import { evalInObsidian } from 'obsidian-integration-testing';
import {
  describe,
  expect,
  it
} from 'vitest';

import type { CustomArrayDict } from '../src/obsidian/internals/collections/CustomArrayDict.d.ts';

interface DictState {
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

describe('CustomArrayDictImpl', () => {
  it('should do at each step what the class of the app does', async () => {
    const { actual, expected } = await evalInObsidian({
      callback({ app, lib, steps }) {
        const AppDict = app.metadataCache.uniqueFileLookup.constructor as new () => CustomArrayDict<string>;
        return { actual: run(new lib.implementations.CustomArrayDictImpl<string>()), expected: run(new AppDict()) };

        function run(dict: CustomArrayDict<string>): DictState[] {
          return steps.map(({ method, parameters }) => {
            (dict[method] as (...values: string[]) => void)(...parameters);
            return {
              containsAbsentKey: dict.contains('absent', 'first'),
              containsSecond: dict.contains('key', 'second'),
              count: dict.count(),
              entries: Object.fromEntries([...dict.data].map(([key, values]) => [key, [...values]])),
              getAbsentKey: dict.get('absent'),
              keys: dict.keys()
            };
          });
        }
      },
      input: { steps: STEPS }
    });

    expect(actual).toEqual(expected);
  });
});
