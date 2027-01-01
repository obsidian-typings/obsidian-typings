import type { TSESTree } from '@typescript-eslint/utils';

import type {
  RuleContext,
  RuleListener
} from './utils.ts';

import { normalizePath } from './utils.ts';

interface InternalTypeNameOptions {
  readonly allow?: readonly string[];
}

/**
Words that say nothing about a type, wherever they stand in its name.
*/
const EMPTY_WORDS: ReadonlySet<string> = new Set(['Custom', 'Data', 'Ex', 'Helper', 'Info', 'Obsidian', 'Unknown', 'Wrapper']);

/**
`Type` says nothing at the end of the name of a type, except in the name of a map, such as `ViewCreatorsByType`.
*/
const EMPTY_TYPE_SUFFIX = /(?<!By)Type$/;

const WORD = /[A-Z]+(?![a-z])|[A-Z][a-z]*|\d+/g;

export const internalTypeName = {
  create(context: RuleContext): RuleListener {
    if (!normalizePath(context.filename).includes('/src/obsidian/internals/')) {
      return {};
    }

    const options = context.options[0] as InternalTypeNameOptions | undefined;
    const allowedNames = new Set(options?.allow);

    function check(node: TSESTree.ClassDeclaration | TSESTree.TSInterfaceDeclaration | TSESTree.TSTypeAliasDeclaration): void {
      const { id } = node;
      if (!id || allowedNames.has(id.name)) {
        return;
      }

      const { name } = id;
      const words: readonly string[] = name.match(WORD) ?? [];
      const emptyWords = new Set(words.filter((word) => EMPTY_WORDS.has(word)));
      if (EMPTY_TYPE_SUFFIX.test(name)) {
        emptyWords.add('Type');
      }
      for (const word of emptyWords) {
        context.report({ data: { name, word }, messageId: 'emptyWord', node: id });
      }

      const repeatedWords = new Set(words.filter((word, index) => words.indexOf(word) !== index));
      for (const word of repeatedWords) {
        context.report({ data: { name, word }, messageId: 'repeatedWord', node: id });
      }
    }

    return {
      ClassDeclaration: check,
      TSInterfaceDeclaration: check,
      TSTypeAliasDeclaration: check
    };
  },
  meta: {
    docs: { description: 'Names of internal types say what the type is, with no empty word and no word twice' },
    messages: {
      emptyWord: '`{{word}}` in `{{name}}` says nothing. Say what the type is, or add the name to the `allow` list when Obsidian itself uses it.',
      repeatedWord: '`{{name}}` says `{{word}}` twice. Say it once, or add the name to the `allow` list when Obsidian itself uses it.'
    },
    schema: [
      {
        additionalProperties: false,
        properties: {
          allow: { items: { type: 'string' as const }, type: 'array' as const, uniqueItems: true }
        },
        type: 'object' as const
      }
    ],
    type: 'suggestion' as const
  }
};
