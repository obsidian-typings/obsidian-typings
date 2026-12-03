import type { Font } from 'satori';

import { toPosixPath } from '@mnaoumov/typescript-lib/path';
import matter from 'gray-matter';
import { existsSync } from 'node:fs';
import {
  mkdir,
  readdir,
  readFile,
  writeFile
} from 'node:fs/promises';
import {
  dirname,
  relative
} from 'node:path/posix';
import { fileURLToPath } from 'node:url';

import type { OgImageContent } from './helpers/og-image.ts';

import {
  computeOgHash,
  loadFonts,
  loadLogoBase64,
  renderOgImage
} from './helpers/og-image.ts';

type CacheManifest = Record<string, string>;

interface PageEntry {
  readonly content: OgImageContent;
  readonly hash: string;
  readonly slug: string;
}

const CONCURRENCY = 10;
const PROGRESS_LOG_INTERVAL = 100;

/**
 * The generated API reference is skipped: one image per page came to 10,764 PNGs / 244 MB per
 * channel of incompressible output — about half the GitHub Pages artifact, which overflowed the
 * 1 GB cap — and cost 10-13 minutes a channel to render. Those pages share {@link DEFAULT_OG_SLUG}
 * instead; see `src/route-data.ts`, which must agree on the slug.
 */
const API_DIR_NAME = 'api';

const DEFAULT_OG_SLUG = 'default';

const DEFAULT_OG_CONTENT: OgImageContent = {
  description: 'Typescript typings for undocumented parts of the Obsidian API.',
  title: 'Obsidian Typings'
};

interface GenerateOptions {
  readonly changedPages: PageEntry[];
  readonly fonts: Font[];
  readonly logoBase64: string;
  readonly manifest: CacheManifest;
  readonly outputDirectory: string;
}

async function collectPages(contentDocsDirectory: string): Promise<PageEntry[]> {
  const pages: PageEntry[] = [{
    content: DEFAULT_OG_CONTENT,
    hash: computeOgHash(DEFAULT_OG_CONTENT),
    slug: DEFAULT_OG_SLUG
  }];
  await walkDirectory(contentDocsDirectory, contentDocsDirectory, pages);
  return pages;
}

function filePathToSlug(filePath: string, contentDocsDirectory: string): string {
  let slug = relative(contentDocsDirectory, filePath);
  slug = slug.replaceAll('\\', '/');
  slug = slug.replace(/\.\w+$/, '');
  slug = slug.replace(/\/index$/, '');
  return slug || 'index';
}

async function generateImagesWithPool(options: GenerateOptions): Promise<void> {
  const { changedPages, fonts, logoBase64, manifest, outputDirectory } = options;
  let completed = 0;
  const total = changedPages.length;

  const pool: Promise<void>[] = [];
  let index = 0;

  async function processNext(): Promise<void> {
    while (index < total) {
      const page = changedPages[index++];
      if (!page) {
        continue;
      }
      const outputPath = `${outputDirectory}/${page.slug}.png`;
      await mkdir(dirname(outputPath), { recursive: true });
      const png = await renderOgImage(page.content, fonts, logoBase64);
      await writeFile(outputPath, png);
      manifest[page.slug] = page.hash;
      completed++;
      if (completed % PROGRESS_LOG_INTERVAL === 0) {
        console.warn(`  ${String(completed)}/${String(total)} images generated...`);
      }
    }
  }

  for (let index_ = 0; index_ < CONCURRENCY; index_++) {
    pool.push(processNext());
  }

  await Promise.all(pool);
}

async function loadCacheManifest(manifestPath: string): Promise<CacheManifest> {
  if (!existsSync(manifestPath)) {
    return {};
  }
  const content = await readFile(manifestPath, 'utf-8');
  return JSON.parse(content) as CacheManifest;
}

async function main(): Promise<void> {
  const docsDirectory = dirname(dirname(toPosixPath(fileURLToPath(import.meta.url))));
  const contentDocsDirectory = `${docsDirectory}/src/content/docs`;
  const outputDirectory = `${docsDirectory}/public/og`;
  const manifestPath = `${outputDirectory}/.cache-manifest.json`;

  // Collect all pages
  const pages = await collectPages(contentDocsDirectory);
  console.warn(`OG images: found ${String(pages.length)} pages`);

  // Load cache manifest
  const manifest = await loadCacheManifest(manifestPath);

  // Filter to changed pages
  const changedPages = pages.filter((page) => manifest[page.slug] !== page.hash);
  console.warn(`OG images: ${String(changedPages.length)} changed / ${String(pages.length)} total`);

  if (changedPages.length === 0) {
    console.warn('All OG images up to date.');
    return;
  }

  // Load fonts and logo once
  const [fonts, logoBase64] = await Promise.all([
    loadFonts(docsDirectory),
    loadLogoBase64(docsDirectory)
  ]);

  // Generate images in parallel with concurrency limit
  await generateImagesWithPool({
    changedPages,
    fonts,
    logoBase64,
    manifest,
    outputDirectory
  });

  // Write updated manifest
  await writeManifest(manifestPath, manifest);
  console.warn(`OG images: done. Generated ${String(changedPages.length)} images.`);
}

async function parsePage(filePath: string, contentDocsDirectory: string): Promise<null | PageEntry> {
  const content = await readFile(filePath, 'utf-8');
  const { data } = matter(content);

  const title = (data['title'] as string | undefined) ?? '';
  if (!title) {
    return null;
  }

  const description = (data['description'] as string | undefined) ?? '';
  const badge = (data['sidebar'] as Record<string, unknown> | undefined)?.['badge'] as
    | Record<string, string>
    | undefined;
  const badgeText = badge?.['text'];

  const slug = filePathToSlug(filePath, contentDocsDirectory);
  /*
   * `badge` is OMITTED rather than set to `undefined`: `@tsconfig/strictest` turns on
   * `exactOptionalPropertyTypes`, so `badge?: string` accepts an absent key but not an explicit
   * `undefined`. Both consumers - `computeOgHash` via `?? ''` and `buildOgImageMarkup` via a truthiness
   * test - already read the two the same way, so this changes no output and no hash.
   */
  const ogContent: OgImageContent = {
    ...(badgeText !== undefined && { badge: badgeText }),
    description,
    title
  };

  return {
    content: ogContent,
    hash: computeOgHash(ogContent),
    slug
  };
}

async function walkDirectory(directory: string, contentDocsDirectory: string, pages: PageEntry[]): Promise<void> {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = `${directory}/${entry.name}`;
    if (entry.isDirectory()) {
      if (directory === contentDocsDirectory && entry.name === API_DIR_NAME) {
        continue;
      }
      await walkDirectory(fullPath, contentDocsDirectory, pages);
    } else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) {
      const page = await parsePage(fullPath, contentDocsDirectory);
      if (page) {
        pages.push(page);
      }
    }
  }
}

async function writeManifest(manifestPath: string, manifest: CacheManifest): Promise<void> {
  await mkdir(dirname(manifestPath), { recursive: true });
  const INDENT = 2;
  await writeFile(manifestPath, JSON.stringify(manifest, null, INDENT));
}

await main();
