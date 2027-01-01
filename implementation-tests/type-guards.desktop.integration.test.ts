import type {
  Reference,
  View
} from 'obsidian';

import { evalInObsidian } from 'obsidian-integration-testing';
import {
  describe,
  expect,
  it
} from 'vitest';

import type { SearchMatcher } from '../src/obsidian/internals/search-query/SearchMatcher.d.ts';

interface ComparisonPropertyMatcher extends SearchMatcher {
  readonly value: SearchMatcher;
}

interface SearchPane extends View {
  readonly getQuery: () => string;
  readonly setQuery: (query: string) => void;
}

/**
 * For each guard, a query with the syntax it is for. None is the query the guards are made from.
 */
const QUERIES = {
  and: 'one two three',
  case: 'match-case:(One two)',
  content: 'content:(one two)',
  file: 'file:one.md',
  negation: '-(one two)',
  or: 'one OR two OR three',
  path: 'path:folder/one',
  property: '[status:done]',
  quotedText: '"one two"',
  regex: String.raw`/^one\d/`,
  tag: 'tag:#one/two',
  text: 'one'
} as const;

describe('reference guards', () => {
  it('should tell apart the references of a note in the metadata cache', async () => {
    const result = await evalInObsidian({
      callback({ app, lib }) {
        const { isEmbedCache, isFrontmatterLinkCache, isLinkCache, isReferenceCache } = lib.implementations;
        const cache = app.metadataCache.getCache('links.md');
        return {
          embeds: cache?.embeds?.map((reference) => applyGuards(reference)),
          frontmatterLinks: cache?.frontmatterLinks?.map((reference) => applyGuards(reference)),
          links: cache?.links?.map((reference) => applyGuards(reference))
        };

        function applyGuards(reference: Reference): Record<string, boolean> {
          return {
            isEmbedCache: isEmbedCache(reference),
            isFrontmatterLinkCache: isFrontmatterLinkCache(reference),
            isLinkCache: isLinkCache(reference),
            isReferenceCache: isReferenceCache(reference)
          };
        }
      }
    });

    expect(result).toEqual({
      embeds: [{ isEmbedCache: true, isFrontmatterLinkCache: false, isLinkCache: false, isReferenceCache: true }],
      frontmatterLinks: [{ isEmbedCache: false, isFrontmatterLinkCache: true, isLinkCache: false, isReferenceCache: false }],
      links: [{ isEmbedCache: false, isFrontmatterLinkCache: false, isLinkCache: true, isReferenceCache: true }]
    });
  });
});

describe('getSearchMatcherGuards', () => {
  it('should each accept the matcher of its own syntax alone', async () => {
    const acceptingGuards = await evalInObsidian({
      callback({ app, lib, queries }) {
        const { getObsidianSearchQueryConstructor, getSearchMatcherGuards } = lib.implementations;
        const guards = Object.entries(getSearchMatcherGuards(app)) as [string, (matcher: SearchMatcher) => boolean][];
        const Query = getObsidianSearchQueryConstructor(app);
        // A subclass can match in another way, so a guard must not vouch for it.
        const textPrototype: unknown = Object.getPrototypeOf(compile('one'));
        const textSubclassPrototype: unknown = Object.create(textPrototype as object);

        return {
          ...Object.fromEntries((Object.entries(queries) as [string, string][]).map(([name, query]) => [name, getAcceptingGuards(compile(query))])),
          comparison: getAcceptingGuards((compile('[count:<5]') as ComparisonPropertyMatcher).value),
          subclassOfText: getAcceptingGuards(Object.create(textSubclassPrototype as object) as SearchMatcher),
          unsupported: getAcceptingGuards(compile('line:(one two)'))
        };

        function compile(query: string): SearchMatcher {
          const { matcher } = new Query(app, query, false);
          if (!matcher) {
            throw new Error(`The query '${query}' did not compile.`);
          }
          return matcher;
        }

        function getAcceptingGuards(matcher: SearchMatcher): string[] {
          return guards.filter(([, guard]) => guard(matcher)).map(([name]) => name);
        }
      },
      input: { queries: QUERIES }
    });

    expect(acceptingGuards).toEqual({
      ...Object.fromEntries(Object.keys(QUERIES).map((name) => [name, [name]])),
      comparison: ['comparison'],
      subclassOfText: [],
      unsupported: []
    });
  });

  it('should leave the query of the open search pane as it was', async () => {
    const query = await evalInObsidian({
      async callback({ app, lib }) {
        const { getSearchMatcherGuards, ViewType } = lib.implementations;
        const leaf = app.workspace.getLeavesOfType(ViewType.Search)[0];
        if (!leaf) {
          throw new Error('The app has no search pane.');
        }
        await leaf.loadIfDeferred();
        const searchPane = leaf.view as SearchPane;
        searchPane.setQuery('nested');
        getSearchMatcherGuards(app);
        const queryAfter = searchPane.getQuery();
        searchPane.setQuery('');
        return queryAfter;
      }
    });

    expect(query).toBe('nested');
  });
});
