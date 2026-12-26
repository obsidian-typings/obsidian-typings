/**
 * @file
 *
 * Reads and writes the files that the official TSDoc check works on: the declarations of the installed `obsidian`
 * package, our augmentations, and the record of the reviewed differences.
 */

import { getRootFolder } from '@mnaoumov/typescript-dev-toolkit/root';
import {
  readdir,
  readFile,
  writeFile
} from 'node:fs/promises';
import { join } from 'node:path/posix';

import type {
  ApplyReviewsResult,
  DocumentedDeclaration,
  OfficialTsdocPart,
  OfficialTsdocReviews
} from './official-tsdoc.ts';

import {
  applyReviews,
  compareOfficialTsdoc,
  getDocumentedDeclarations,
  getOfficialParts,
  getWronglyTaggedKeys
} from './official-tsdoc.ts';

const AUGMENTATION_FOLDERS = ['src/obsidian/augmentations', 'src/globals/augmentations'];
const JSON_INDENT = 2;
const OFFICIAL_DECLARATION_PATH = 'node_modules/obsidian/obsidian.d.ts';

/**
 * Where the reviewed differences are recorded, relative to the repository root.
 */
export const OFFICIAL_TSDOC_REVIEWS_PATH = 'scripts/official-tsdoc-reviews.json';

/**
 * The state of the typings comments against the official ones.
 */
export interface OfficialTsdocState extends ApplyReviewsResult {
  /**
   * Every official part.
   */
  readonly officialParts: readonly OfficialTsdocPart[];

  /**
   * The record that was applied.
   */
  readonly reviews: OfficialTsdocReviews;

  /**
   * The declarations of the typings.
   */
  readonly typingsDeclarations: readonly DocumentedDeclaration[];

  /**
   * The members that the package declares and the typings tag only `@unofficial`.
   */
  readonly wronglyTaggedKeys: readonly string[];
}

/**
 * Compares the typings with the installed `obsidian` package.
 *
 * @returns The state.
 */
export async function readOfficialTsdocState(): Promise<OfficialTsdocState> {
  const officialDeclarations = getDocumentedDeclarations(await readFile(resolveFromRoot(OFFICIAL_DECLARATION_PATH), 'utf-8'));
  const typingsDeclarations = await readTypingsDeclarations();
  const officialParts = getOfficialParts(officialDeclarations);
  const reviews = JSON.parse(await readFile(resolveFromRoot(OFFICIAL_TSDOC_REVIEWS_PATH), 'utf-8')) as OfficialTsdocReviews;
  const findings = compareOfficialTsdoc({ officialDeclarations, typingsDeclarations });

  return {
    ...applyReviews({ findings, officialParts, reviews }),
    officialParts,
    reviews,
    typingsDeclarations,
    wronglyTaggedKeys: getWronglyTaggedKeys({ officialDeclarations, typingsDeclarations })
  };
}

/**
 * Writes the record of the reviewed differences, sorted.
 *
 * @param reviews - The record.
 */
export async function writeOfficialTsdocReviews(reviews: OfficialTsdocReviews): Promise<void> {
  const sortedReviews: OfficialTsdocReviews = {
    exceptions: [...reviews.exceptions].sort((left, right) => compareText(left.id, right.id)),
    pendingPullRequests: reviews.pendingPullRequests.map(({ parts, url }) => ({ parts: sortKeys(parts), url })),
    reworded: sortKeys(reviews.reworded)
  };
  await writeFile(resolveFromRoot(OFFICIAL_TSDOC_REVIEWS_PATH), `${JSON.stringify(sortedReviews, null, JSON_INDENT)}\n`);
}

function compareText(left: string, right: string): number {
  if (left === right) {
    return 0;
  }
  return left < right ? -1 : 1;
}

async function readTypingsDeclarations(): Promise<DocumentedDeclaration[]> {
  const declarations: DocumentedDeclaration[] = [];

  for (const folder of AUGMENTATION_FOLDERS) {
    const folderPath = resolveFromRoot(folder);
    const filePaths = await readdir(folderPath, { recursive: true });
    for (const filePath of filePaths.filter((path) => path.endsWith('.d.ts')).sort()) {
      declarations.push(...getDocumentedDeclarations(await readFile(join(folderPath, filePath), 'utf-8')));
    }
  }

  return declarations;
}

function resolveFromRoot(path: string): string {
  const root = getRootFolder();

  if (!root) {
    throw new Error('Could not find root folder');
  }

  return join(root, path);
}

function sortKeys(record: Readonly<Record<string, string>>): Record<string, string> {
  return Object.fromEntries(Object.entries(record).sort(([left], [right]) => compareText(left, right)));
}
