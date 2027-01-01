import { evalInObsidian } from 'obsidian-integration-testing';
import {
  describe,
  expect,
  it
} from 'vitest';

import type { UniqueArrayMultimap } from '../src/obsidian/internals/collections/UniqueArrayMultimap.d.ts';

interface MultimapState {
  readonly containsAbsentKey: boolean;
  readonly containsSecond: boolean;
  readonly count: number;
  readonly entries: Record<string, string[]>;
  readonly getAbsentKey: null | string[];
  readonly keys: string[];
}

interface Step {
  readonly method: 'add' | 'clear' | 'clearAll' | 'remove';
  readonly parameters: string[];
}

/**
 * Each step changes what the one before left. Together they take every path of the class.
 */
const STEPS: readonly Step[] = [
  { method: 'add', parameters: ['key', 'first'] },
  { method: 'add', parameters: ['key', 'second'] },
  { method: 'add', parameters: ['key', 'second'] },
  { method: 'add', parameters: ['other', 'second'] },
  { method: 'remove', parameters: ['key', 'absent'] },
  { method: 'remove', parameters: ['absent', 'first'] },
  { method: 'remove', parameters: ['key', 'first'] },
  { method: 'remove', parameters: ['key', 'second'] },
  { method: 'add', parameters: ['key', 'first'] },
  { method: 'clear', parameters: ['absent'] },
  { method: 'clear', parameters: ['other'] },
  { method: 'add', parameters: ['third', 'first'] },
  { method: 'clearAll', parameters: [] }
];

describe('UniqueArrayMultimapImpl', () => {
  it('should do at each step what the class of the app does', async () => {
    const { actual, expected } = await evalInObsidian({
      callback({ app, lib, steps }) {
        const AppMultimap = app.metadataCache.uniqueFileLookup.constructor as new () => UniqueArrayMultimap<string>;
        return { actual: run(new lib.implementations.UniqueArrayMultimapImpl<string>()), expected: run(new AppMultimap()) };

        function run(multimap: UniqueArrayMultimap<string>): MultimapState[] {
          return steps.map(({ method, parameters }) => {
            (multimap[method] as (...values: string[]) => void)(...parameters);
            return {
              containsAbsentKey: multimap.contains('absent', 'first'),
              containsSecond: multimap.contains('key', 'second'),
              count: multimap.count(),
              entries: Object.fromEntries([...multimap.data].map(([key, values]) => [key, [...values]])),
              getAbsentKey: multimap.get('absent'),
              keys: multimap.keys()
            };
          });
        }
      },
      input: { steps: STEPS }
    });

    expect(actual).toEqual(expected);
  });
});
