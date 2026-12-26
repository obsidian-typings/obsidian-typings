import dedent from 'dedent';
import {
  describe,
  expect,
  it
} from 'vitest';

import type {
  OfficialTsdocFinding,
  OfficialTsdocReviews
} from './official-tsdoc.ts';

import {
  applyReviews,
  compareOfficialTsdoc,
  getDocumentedDeclarations,
  getOfficialParts,
  getProposedParts,
  getWronglyTaggedKeys,
  hashPart,
  normalizeText,
  parseTsdoc
} from './official-tsdoc.ts';

const NO_REVIEWS: OfficialTsdocReviews = { exceptions: [], pendingPullRequests: [], reworded: {} };

const OFFICIAL = dedent`
  export class Modal {
    /**
     * Sets the content.
     * @param content The content, as text or as a fragment.
     * @returns The modal.
     * @throws If the modal is closed.
     * @example
     * \`\`\`ts
     * modal.setContent('foo');
     * \`\`\`
     * @deprecated - Use \`setBody\`.
     * @public
     * @since 1.2.3
     */
    setContent(content: string): this;
  }
`;

function applyTo(official: string, typings: string, reviews: Partial<OfficialTsdocReviews> = {}): ReturnType<typeof applyReviews> {
  return applyReviews({
    findings: compare(official, typings),
    officialParts: getOfficialParts(getDocumentedDeclarations(official)),
    reviews: { ...NO_REVIEWS, ...reviews }
  });
}

function compare(official: string, typings: string): OfficialTsdocFinding[] {
  return compareOfficialTsdoc({
    officialDeclarations: getDocumentedDeclarations(official),
    typingsDeclarations: getDocumentedDeclarations(typings)
  });
}

function getIds(findings: readonly OfficialTsdocFinding[]): string[] {
  return findings.map((finding) => finding.id);
}

function toClass(comment: string, member = 'open(): void;'): string {
  return `export class Modal {\n/**\n${comment}\n@public\n*/\n${member}\n}`;
}

function toTypings(comment: string, member = 'open(): void;', tag = 'official'): string {
  return `export {};\ndeclare module 'obsidian' {\ninterface Modal {\n/**\n${comment}\n@${tag}\n*/\n${member}\n}\n}`;
}

describe('compareOfficialTsdoc', () => {
  it('passes typings that hold every official part and say more', () => {
    const typings = toTypings(
      dedent`
        Sets the content. It replaces what is there.
        @param content - The content, as text or as a fragment. It is not sanitized.
        @returns The modal.
        @throws If the modal is closed.
        @example
        \`\`\`ts
        modal.setContent('foo');
        \`\`\`
        @deprecated - Use \`setBody\`.
        @since 1.2.3
      `,
      'setContent(content: string): this;'
    );

    expect(compare(OFFICIAL, typings)).toEqual([]);
  });

  it('reports every kind of part that the typings do not have', () => {
    const findings = compare(OFFICIAL, toTypings('', 'setContent(content: string): this;'));

    expect(getIds(findings)).toEqual([
      'Modal.setContent description',
      'Modal.setContent @param content',
      'Modal.setContent @returns',
      'Modal.setContent @throws',
      'Modal.setContent @example',
      'Modal.setContent @deprecated',
      'Modal.setContent @since'
    ]);
    expect(findings.every((finding) => finding.isAbsent)).toBe(true);
  });

  it('reports another wording with both texts', () => {
    expect(compare(toClass('Opens the modal on top.'), toTypings('Opens the modal.'))).toEqual([{
      hash: hashPart('Opens the modal on top.'),
      id: 'Modal.open description',
      isAbsent: false,
      officialText: 'Opens the modal on top.',
      typingsText: 'Opens the modal.'
    }]);
  });

  it('accepts the description in the remarks', () => {
    expect(compare(toClass('Opens it.'), toTypings('Shows the modal.\n@remarks Opens it.'))).toEqual([]);
  });

  it('compares the version of `@since` exactly', () => {
    expect(getIds(compare(toClass('@since 1.1'), toTypings('@since 1.1.0')))).toEqual(['Modal.open @since']);
  });

  it('leaves out a member that the typings do not redeclare or tag `@unofficial`', () => {
    expect(compare(toClass('Opens it.'), toTypings('Closes it.', 'close(): void;'))).toEqual([]);
    expect(compare(toClass('Opens it.'), toTypings('Shows it.', 'open(): void;', 'unofficial'))).toEqual([]);
  });

  it('compares a top-level comment, which carries no `@official` tag', () => {
    const official = '/** A dialog that blocks the app. */ export class Modal {}';
    const typings = 'declare module \'obsidian\' { /** A dialog. */ interface Modal {} }';

    expect(getIds(compare(official, typings))).toEqual(['Modal description']);
  });

  it('tells overloads apart by the literal of the first parameter', () => {
    const official = dedent`
      export class Vault {
        /** Called on create. */
        on(name: 'create', callback: () => void): void;
        /** Called on delete. */
        on(name: 'delete', callback: () => void): void;
      }
    `;
    const typings = dedent`
      declare module 'obsidian' {
        interface Vault {
          /** Called on delete.
           * @official */
          on(name: 'create', callback: () => void): void;
          /** Called on delete.
           * @official */
          on(name: 'delete', callback: () => void): void;
        }
      }
    `;

    expect(getIds(compare(official, typings))).toEqual(['Vault.on(\'create\') description']);
  });

  it('tells overloads apart by their parameters', () => {
    const official = dedent`
      export class Workspace {
        /** @since 0.13.8 */
        duplicateLeaf(leaf: string): void;
        /** @since 1.1.0 */
        duplicateLeaf(leaf: string, leafType: string): void;
      }
    `;
    const typings = dedent`
      declare module 'obsidian' {
        interface Workspace {
          /** @official
           * @since 1.1.0 */
          duplicateLeaf(leaf: string): void;
          /** @official
           * @since 1.1.0 */
          duplicateLeaf(leaf: string, leafType: string): void;
        }
      }
    `;

    expect(getIds(compare(official, typings))).toEqual(['Workspace.duplicateLeaf @since']);
  });

  it('finds a renamed parameter by its position', () => {
    const official = toClass('@param isWarning Whether it warns.', 'setWarning(isWarning: boolean): void;');

    expect(compare(official, toTypings('@param warning - Whether it warns.', 'setWarning(warning: boolean): void;'))).toEqual([]);
    expect(getIds(compare(official, toTypings('@param warning - A flag.', 'setWarning(warning: boolean): void;')))).toEqual(['Modal.setWarning @param isWarning']);
  });

  it('finds a parameter that the official comment names wrongly by its place among the documented ones', () => {
    const official = toClass('@param state Whether it warns.', 'setWarning(isWarning: boolean): void;');

    expect(compare(official, toTypings('@param warning - Whether it warns.', 'setWarning(warning: boolean): void;'))).toEqual([]);
  });
});

describe('applyReviews', () => {
  const official = toClass('Opens the modal.');
  const typings = toTypings('Shows the modal.');
  const id = 'Modal.open description';
  const hash = hashPart('Opens the modal.');

  it('reports a difference nobody reviewed', () => {
    expect(getIds(applyTo(official, typings).openFindings)).toEqual([id]);
  });

  it('accepts a reviewed wording', () => {
    expect(applyTo(official, typings, { reworded: { [id]: hash } })).toEqual({ openFindings: [], releasedPullRequestParts: [], staleIds: [] });
  });

  it('reports a reviewed wording again when the official text changes', () => {
    expect(getIds(applyTo(toClass('Opens the modal on top.'), typings, { reworded: { [id]: hash } }).openFindings)).toEqual([id]);
  });

  it('reports a reviewed wording again when the typings lose the part', () => {
    expect(getIds(applyTo(official, toTypings(''), { reworded: { [id]: hash } }).openFindings)).toEqual([id]);
  });

  it('accepts an absent part only with an exception that has a reason and matches the official text', () => {
    const absent = toTypings('');

    expect(applyTo(official, absent, { exceptions: [{ hash, id, reason: 'The official text describes another type.' }] }).openFindings).toEqual([]);
    expect(getIds(applyTo(official, absent, { exceptions: [{ hash, id, reason: ' ' }] }).openFindings)).toEqual([id]);
    expect(getIds(applyTo(official, absent, { exceptions: [{ hash: hashPart('Other.'), id, reason: 'Wrong.' }] }).openFindings)).toEqual([id]);
  });

  it('reports the records that match no difference', () => {
    const reviews = { exceptions: [{ hash, id: 'Modal.close description', reason: 'Wrong.' }], reworded: { [id]: hash } };

    expect(applyTo(official, toTypings('Opens the modal.'), reviews).staleIds).toEqual(['Modal.close description', id]);
  });

  it('reports a pull request part once the package has its text', () => {
    const url = 'https://github.com/obsidianmd/obsidian-api/pull/1';
    const pendingPullRequests = [{ parts: { [id]: hashPart('Shows the modal.') }, url }];

    expect(applyTo(official, typings, { pendingPullRequests, reworded: { [id]: hash } }).releasedPullRequestParts).toEqual([]);
    expect(applyTo(toClass('Shows the modal.'), typings, { pendingPullRequests }).releasedPullRequestParts).toEqual([`${url}: ${id}`]);
  });
});

describe('getProposedParts', () => {
  it('lists the parts that a proposed version adds or changes', () => {
    const officialParts = getOfficialParts(getDocumentedDeclarations(toClass('Opens it.\n@since 1.0.0')));
    const proposedDeclarations = getDocumentedDeclarations(toClass('Opens the modal.\n@returns Nothing.\n@since 1.0.0'));

    expect(getProposedParts({ officialParts, proposedDeclarations }).map(({ id }) => id)).toEqual(['Modal.open description', 'Modal.open @returns']);
  });
});

describe('getWronglyTaggedKeys', () => {
  it('lists the official members that only an `@unofficial` tag redeclares', () => {
    const officialDeclarations = getDocumentedDeclarations('export class Modal { open(): void; close(): void; private constructor(); }');
    const typingsDeclarations = getDocumentedDeclarations(dedent`
      declare module 'obsidian' {
        interface Modal {
          /** @unofficial */
          open(): void;
          /** @official */
          close(): void;
          /** @unofficial */
          close(force: boolean): void;
          /** @unofficial */
          constructor__?(app: string): this;
          /** @unofficial */
          own: string;
        }
      }
    `);

    expect(getWronglyTaggedKeys({ officialDeclarations, typingsDeclarations })).toEqual(['Modal.open']);
  });
});

describe('getDocumentedDeclarations', () => {
  it('names globals, call signatures, index signatures, type literals and suffixed redeclarations', () => {
    const sourceText = dedent`
      declare global {
        interface Array<T> { first(): T; }
        function sleep(): void;
        namespace Platform { const isMobile: boolean; }
      }
      declare module 'obsidian' {
        interface Debouncer { (): void; [key: string]: unknown; index__(key: string): unknown; constructor2__(): this; }
        type Sort__ = { property: string };
        const Platform: { isDesktop: boolean };
        enum State { Shown }
      }
      declare module 'other' { interface Ignored {} }
    `;

    expect(getDocumentedDeclarations(sourceText).map((declaration) => declaration.key)).toEqual([
      'global.Array',
      'global.Array.first',
      'global.sleep',
      'global.Platform.isMobile',
      'Debouncer',
      'Debouncer.(call)',
      'Debouncer.[index]',
      'Debouncer.[index]',
      'Debouncer.constructor',
      'Sort',
      'Sort.property',
      'Platform',
      'Platform.isDesktop',
      'State',
      'State.Shown'
    ]);
  });
});

describe('getOfficialParts', () => {
  it('numbers the parts that share an id', () => {
    const declarations = getDocumentedDeclarations(toClass('Opens it.\n@example a\n@example b'));

    expect(getOfficialParts(declarations).map(({ id }) => id)).toEqual(['Modal.open description', 'Modal.open @example', 'Modal.open @example #2']);
  });
});

describe('parseTsdoc', () => {
  it('ignores a tag inside a code fence', () => {
    const { parts, tags } = parseTsdoc('/**\n * Text.\n * ```ts\n * @Decorator\n * ```\n * @since 1.0.0\n */');

    expect(parts.map((part) => part.kind)).toEqual(['description', 'since']);
    expect([...tags]).toEqual(['since']);
  });

  it('reads the tags after a fence that is never closed', () => {
    expect([...parseTsdoc('/**\n * ```ts\n * foo\n * @official\n */').tags]).toEqual(['official']);
  });

  it('reads the spellings of one tag as the same kind', () => {
    expect(parseTsdoc('/**\n * @return a\n * @remark b\n * @template T c\n */').parts).toEqual([
      { kind: 'returns', name: '', text: 'a' },
      { kind: 'remarks', name: '', text: 'b' },
      { kind: 'typeParam', name: 'T', text: 'c' }
    ]);
  });
});

describe('normalizeText', () => {
  it('ignores case, punctuation, line breaks and links', () => {
    expect(normalizeText('See {@link obsidian#Modal.open | the `open` method},\nor {@link obsidian#App}.')).toBe('see the open method or app');
  });
});
