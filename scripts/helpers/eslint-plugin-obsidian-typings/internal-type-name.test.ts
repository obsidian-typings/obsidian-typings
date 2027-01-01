import { toRuleTesterModule } from '@mnaoumov/typescript-dev-toolkit/linters/eslint-rules/rule-tester-helper';
import { RuleTester } from '@typescript-eslint/rule-tester';
import {
  afterAll,
  describe,
  it
} from 'vitest';

import { internalTypeName } from './internal-type-name.ts';
import { toEslintRule } from './utils.ts';

RuleTester.afterAll = afterAll;
RuleTester.describe = describe;
RuleTester.it = it;

const ruleTester = new RuleTester();
const INTERNALS_FILENAME = '/repo/src/obsidian/internals/Foo.d.ts';

ruleTester.run('internal-type-name', toRuleTesterModule(toEslintRule(internalTypeName)), {
  invalid: [
    {
      code: 'export interface CustomArrayDict {}',
      errors: [{ data: { name: 'CustomArrayDict', word: 'Custom' }, messageId: 'emptyWord' }],
      filename: INTERNALS_FILENAME,
      name: 'an empty word'
    },
    {
      code: 'export type CanvasUnknownData = unknown;',
      errors: [
        { data: { name: 'CanvasUnknownData', word: 'Unknown' }, messageId: 'emptyWord' },
        { data: { name: 'CanvasUnknownData', word: 'Data' }, messageId: 'emptyWord' }
      ],
      filename: INTERNALS_FILENAME,
      name: 'two empty words'
    },
    {
      code: 'export type GraphColorType = string;',
      errors: [{ data: { name: 'GraphColorType', word: 'Type' }, messageId: 'emptyWord' }],
      filename: INTERNALS_FILENAME,
      name: '`Type` at the end'
    },
    {
      code: 'export interface CommandsCommandsRecord {}',
      errors: [{ data: { name: 'CommandsCommandsRecord', word: 'Commands' }, messageId: 'repeatedWord' }],
      filename: INTERNALS_FILENAME,
      name: 'a word said twice'
    },
    {
      code: 'export declare class NodeBaseBaseBase {}',
      errors: [{ data: { name: 'NodeBaseBaseBase', word: 'Base' }, messageId: 'repeatedWord' }],
      filename: INTERNALS_FILENAME,
      name: 'a word said three times is one report'
    },
    {
      code: 'export interface PropertyInfo {}',
      errors: [{ messageId: 'emptyWord' }],
      filename: INTERNALS_FILENAME,
      name: 'a name that is not on the allow list',
      options: [{ allow: ['TypeInfo'] }]
    }
  ],
  valid: [
    {
      code: 'export interface UniqueArrayMultimap<T> { data: T; }',
      filename: INTERNALS_FILENAME,
      name: 'a name that says what the type is'
    },
    {
      code: 'export type ViewCreatorsByType = Record<string, unknown>;',
      filename: INTERNALS_FILENAME,
      name: '`Type` as the key of a map'
    },
    {
      code: 'export interface DatabaseExtension {}',
      filename: INTERNALS_FILENAME,
      name: 'an empty word inside another word'
    },
    {
      code: 'export interface PropertyInfo {}',
      filename: INTERNALS_FILENAME,
      name: 'a name on the allow list',
      options: [{ allow: ['PropertyInfo'] }]
    },
    {
      code: 'export interface ElectronData {}',
      filename: '/repo/src/electron/internals/ElectronData.d.ts',
      name: 'an internal type of another package'
    }
  ]
});
