/**
 * @file
 *
 * The typings redeclare the members of the `obsidian` package with comments of their own. An editor shows the comment of
 * the redeclaration, so whatever the official comment says and ours does not is lost to the reader. These helpers
 * compare the two comments part by part (the description, each `@param`, `@returns`, `@throws`, `@example`,
 * `@deprecated`, `@since`) and report every official part that the typings do not hold.
 *
 * A program cannot tell a part that says the same thing in other words from a part that lost a fact, so a person
 * reads it once and records the hash of the official text. The record is good for that text only: when the official text
 * changes, the hash no longer matches and the part is reported again.
 */

import type {
  Node,
  ParameterDeclaration,
  SourceFile,
  Statement
} from 'typescript';

import { createHash } from 'node:crypto';
import {
  createSourceFile,
  getLeadingCommentRanges,
  isClassDeclaration,
  isConstructorDeclaration,
  isEnumDeclaration,
  isFunctionDeclaration,
  isIdentifier,
  isInterfaceDeclaration,
  isLiteralTypeNode,
  isModuleBlock,
  isModuleDeclaration,
  isStringLiteral,
  isTypeAliasDeclaration,
  isTypeLiteralNode,
  isVariableStatement,
  ScriptTarget,
  SyntaxKind
} from 'typescript';

const HASH_LENGTH = 12;
const GLOBAL_PREFIX = 'global.';
const CALL_SIGNATURE_NAME = '(call)';
const CONSTRUCTOR_NAME = 'constructor';
const INDEX_SIGNATURE_NAME = '[index]';
const DESCRIPTION_PART = 'description';
const TSDOC_START = '/**';
const FENCE_PAIR_LENGTH = 2;
const FENCE_REG_EXP = /^\s*```/;

/**
 * The tags whose text is compared. Every other official tag (`@public`, `@inheritDoc`) carries no text of its own.
 */
const COMPARED_TAGS = new Set(['deprecated', 'example', 'param', 'remarks', 'returns', 'since', 'throws', 'typeParam']);

/**
 * The spellings the two sides use for one tag.
 */
const TAG_ALIASES: Readonly<Record<string, string>> = {
  remark: 'remarks',
  return: 'returns',
  template: 'typeParam'
};

/**
 * The parts of a typings comment that may hold an official part of a given kind, besides the part of the same kind.
 */
const ALTERNATIVE_KINDS: Readonly<Record<string, readonly string[]>> = {
  [DESCRIPTION_PART]: ['remarks'],
  remarks: [DESCRIPTION_PART]
};

/**
 * What {@link applyReviews} found.
 */
export interface ApplyReviewsResult {
  /**
   * The findings nobody has reviewed, or whose official text changed since.
   */
  readonly openFindings: readonly OfficialTsdocFinding[];

  /**
   * The pull request parts that the `obsidian` package has published, as `<url>: <id>`.
   */
  readonly releasedPullRequestParts: readonly string[];

  /**
   * The ids of the records that match no finding any more, so they have to go.
   */
  readonly staleIds: readonly string[];
}

/**
 * One comment, attached to the declaration it documents.
 */
export interface DocumentedDeclaration {
  /**
   * The declaration's name, such as `Modal.setContent`, or `global.Array.first` for a global.
   */
  readonly key: string;

  /**
   * The string literal the first parameter is typed as, which tells the overloads of `Workspace.on` apart.
   */
  readonly literal: null | string;

  /**
   * The names of the parameters, in order.
   */
  readonly parameterNames: readonly string[];

  /**
   * The parts of the comment. Empty when the declaration has none.
   */
  readonly parts: readonly TsdocPart[];

  /**
   * The names of every tag in the comment, `official` among them.
   */
  readonly tags: ReadonlySet<string>;
}

/**
 * An official part that the typings do not hold, and why that is right.
 */
export interface OfficialTsdocException {
  /**
   * The {@link hashPart} of the official text the reason is about.
   */
  readonly hash: string;

  /**
   * The declaration and the part, as {@link OfficialTsdocFinding.id} spells them.
   */
  readonly id: string;

  /**
   * Why the typings do not say what the official text says.
   */
  readonly reason: string;
}

/**
 * An official part that the typings do not hold as it stands.
 */
export interface OfficialTsdocFinding {
  /**
   * The {@link hashPart} of the official text.
   */
  readonly hash: string;

  /**
   * The declaration and the part, such as `Modal.setContent description`.
   */
  readonly id: string;

  /**
   * Whether the typings comment has no part of that kind at all, so there is no other wording to accept.
   */
  readonly isAbsent: boolean;

  /**
   * The official text.
   */
  readonly officialText: string;

  /**
   * What the typings say in its place. Empty when {@link OfficialTsdocFinding.isAbsent}.
   */
  readonly typingsText: string;
}

/**
 * A part of an official comment, with the declaration it belongs to.
 */
export interface OfficialTsdocPart {
  /**
   * The declaration.
   */
  readonly declaration: DocumentedDeclaration;

  /**
   * The declaration and the part, such as `Modal.setContent description`. Repeated ones are numbered: `... #2`.
   */
  readonly id: string;

  /**
   * The part.
   */
  readonly part: TsdocPart;
}

/**
 * A pull request on the `obsidian` package whose comments the typings already carry.
 */
export interface OfficialTsdocPullRequest {
  /**
   * The parts that the pull request proposes, by {@link OfficialTsdocPart.id}, with the {@link hashPart} of the
   * proposed text.
   */
  readonly parts: Readonly<Record<string, string>>;

  /**
   * The pull request.
   */
  readonly url: string;
}

/**
 * The reviewed differences, as `scripts/official-tsdoc-reviews.json` holds them.
 */
export interface OfficialTsdocReviews {
  /**
   * The parts the typings leave out on purpose.
   */
  readonly exceptions: readonly OfficialTsdocException[];

  /**
   * The pull requests that are not released yet. If one ends without its text being taken, its parts name the comments
   * to look at again.
   */
  readonly pendingPullRequests: readonly OfficialTsdocPullRequest[];

  /**
   * The parts the typings say in other words, by {@link OfficialTsdocFinding.id}, with the hash of the official text
   * that was compared.
   */
  readonly reworded: Readonly<Record<string, string>>;
}

/**
 * One part of a comment.
 */
export interface TsdocPart {
  /**
   * `description`, or the tag name.
   */
  readonly kind: string;

  /**
   * The parameter's name, for `param` and `typeParam`. Empty for every other kind.
   */
  readonly name: string;

  /**
   * The text of the part, without the name.
   */
  readonly text: string;
}

interface ApplyReviewsParams {
  readonly findings: readonly OfficialTsdocFinding[];

  /**
   * Every official part, from {@link getOfficialParts}.
   */
  readonly officialParts: readonly OfficialTsdocPart[];
  readonly reviews: OfficialTsdocReviews;
}

interface CompareOfficialTsdocParams {
  readonly officialDeclarations: readonly DocumentedDeclaration[];
  readonly typingsDeclarations: readonly DocumentedDeclaration[];
}

interface FindPartParams {
  readonly candidates: readonly DocumentedDeclaration[];
  readonly officialPart: OfficialTsdocPart;
}

interface GetProposedPartsParams {
  readonly officialParts: readonly OfficialTsdocPart[];
  readonly proposedDeclarations: readonly DocumentedDeclaration[];
}

interface GetSamePartsParams {
  readonly candidate: DocumentedDeclaration;
  readonly official: DocumentedDeclaration;
  readonly part: TsdocPart;
}

interface GetWronglyTaggedKeysParams {
  readonly officialDeclarations: readonly DocumentedDeclaration[];
  readonly typingsDeclarations: readonly DocumentedDeclaration[];
}

/**
 * Splits the findings into the reviewed and the open ones.
 *
 * @param params - The findings and the review records.
 * @returns The open findings and the records nothing uses.
 */
export function applyReviews(params: ApplyReviewsParams): ApplyReviewsResult {
  const usedIds = new Set<string>();
  const exceptions = new Map(params.reviews.exceptions.map((exception) => [exception.id, exception]));

  const openFindings = params.findings.filter((finding) => {
    const exception = exceptions.get(finding.id);
    if (exception) {
      usedIds.add(finding.id);
      return exception.hash !== finding.hash || exception.reason.trim() === '';
    }

    const rewordedHash = params.reviews.reworded[finding.id];
    if (rewordedHash === undefined) {
      return true;
    }

    usedIds.add(finding.id);
    return finding.isAbsent || rewordedHash !== finding.hash;
  });

  const recordedIds = [...exceptions.keys(), ...Object.keys(params.reviews.reworded)];
  const officialHashes = new Map(params.officialParts.map(({ id, part }) => [id, hashPart(part.text)]));
  return {
    openFindings,
    releasedPullRequestParts: params.reviews.pendingPullRequests.flatMap(({ parts, url }) => Object.entries(parts).filter(([id, hash]) => officialHashes.get(id) === hash).map(([id]) => `${url}: ${id}`)),
    staleIds: recordedIds.filter((id) => !usedIds.has(id))
  };
}

/**
 * Lists the official parts that the typings comments do not hold.
 *
 * A member is compared when the typings redeclare it with the tag `@official`, and a top-level declaration whenever the
 * typings redeclare it, since those carry no such tag. What the typings do not redeclare keeps its official comment.
 *
 * @param params - The declarations of both sides.
 * @returns The findings, in the order of the official declarations.
 */
export function compareOfficialTsdoc(params: CompareOfficialTsdocParams): OfficialTsdocFinding[] {
  const typingsByKey = new Map<string, DocumentedDeclaration[]>();
  for (const declaration of params.typingsDeclarations) {
    typingsByKey.set(declaration.key, [...(typingsByKey.get(declaration.key) ?? []), declaration]);
  }

  return getOfficialParts(params.officialDeclarations).flatMap((officialPart) => {
    const { key } = officialPart.declaration;
    const candidates = (typingsByKey.get(key) ?? []).filter((declaration) => isTopLevelKey(key) || declaration.tags.has('official'));
    return candidates.length === 0 ? [] : findPart({ candidates, officialPart });
  });
}

/**
 * Lists the documented declarations of a declaration file.
 *
 * @param sourceText - The file's text.
 * @returns The declarations, those inside `declare global` under a `global.` prefix.
 */
export function getDocumentedDeclarations(sourceText: string): DocumentedDeclaration[] {
  const sourceFile = createSourceFile('module.d.ts', sourceText, ScriptTarget.Latest, true);
  return sourceFile.statements.flatMap((statement) => getStatementDeclarations(statement, '', sourceFile));
}

/**
 * Lists the parts of the official comments, each with an id of its own.
 *
 * @param officialDeclarations - The declarations of the `obsidian` package.
 * @returns The parts, in order.
 */
export function getOfficialParts(officialDeclarations: readonly DocumentedDeclaration[]): OfficialTsdocPart[] {
  const counts = new Map<string, number>();

  return officialDeclarations.flatMap((declaration) =>
    declaration.parts.map((part) => {
      const declarationId = declaration.literal === null ? declaration.key : `${declaration.key}('${declaration.literal}')`;
      const partKind = part.kind === DESCRIPTION_PART ? part.kind : `@${part.kind}`;
      const id = [declarationId, partKind, part.name].filter(Boolean).join(' ');
      const count = (counts.get(id) ?? 0) + 1;
      counts.set(id, count);
      return { declaration, id: count === 1 ? id : `${id} #${String(count)}`, part };
    })
  );
}

/**
 * Lists the parts that a proposed version of the `obsidian` package adds or changes.
 *
 * @param params - The current parts and the declarations of the proposed version.
 * @returns The parts, in order.
 */
export function getProposedParts(params: GetProposedPartsParams): OfficialTsdocPart[] {
  const officialHashes = new Map(params.officialParts.map(({ id, part }) => [id, hashPart(part.text)]));
  return getOfficialParts(params.proposedDeclarations).filter(({ id, part }) => officialHashes.get(id) !== hashPart(part.text));
}

/**
 * Lists the members that the `obsidian` package declares and the typings tag only `@unofficial`, which would leave their
 * comments out of the comparison. A constructor is left out: the package declares some of them `private`, without parameters.
 *
 * @param params - The declarations of both sides.
 * @returns The keys, sorted.
 */
export function getWronglyTaggedKeys(params: GetWronglyTaggedKeysParams): string[] {
  const officialKeys = new Set(params.officialDeclarations.map((declaration) => declaration.key));
  const taggedKeys = new Set(params.typingsDeclarations.filter((declaration) => declaration.tags.has('official')).map((declaration) => declaration.key));
  const keys = params.typingsDeclarations
    .filter((declaration) => declaration.tags.has('unofficial') && officialKeys.has(declaration.key) && !taggedKeys.has(declaration.key))
    .map((declaration) => declaration.key)
    .filter((key) => !key.endsWith(`.${CONSTRUCTOR_NAME}`));
  return [...new Set(keys)].sort();
}

/**
 * Hashes the text of an official part, ignoring what {@link normalizeText} ignores.
 *
 * @param text - The text.
 * @returns The hash.
 */
export function hashPart(text: string): string {
  return createHash('sha256').update(normalizeText(text)).digest('hex').slice(0, HASH_LENGTH);
}

/**
 * Reduces a text to its words, so that a change of case, punctuation, line breaks or markup is not a difference.
 *
 * @param text - The text.
 * @returns The words, separated by single spaces.
 */
export function normalizeText(text: string): string {
  return text
    .replaceAll(/\{@link\s+[^}|]+\|(?<label>[^}]*)\}/g, '$<label>')
    .replaceAll(/\{@link\s+(?<target>[^}]+)\}/g, '$<target>')
    .replaceAll('obsidian#', '')
    .toLowerCase()
    .replaceAll(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/**
 * Splits a comment into its parts.
 *
 * @param comment - The comment, with its delimiters.
 * @returns The parts whose text is compared, and the names of all the tags.
 */
export function parseTsdoc(comment: string): Pick<DocumentedDeclaration, 'parts' | 'tags'> {
  const lines = comment.replace(/^\/\*\*/, '').replace(/\*\/$/, '').split(/\r?\n/).map((line) => line.replace(/^\s*\* ?/, ''));

  // An unclosed fence would swallow every tag after it, so then the fences do not count.
  const fenceCount = lines.filter((line) => FENCE_REG_EXP.test(line)).length;
  const areFencesBalanced = fenceCount % FENCE_PAIR_LENGTH === 0;
  const blocks: string[][] = [[]];
  const kinds = [DESCRIPTION_PART];
  let isInsideFence = false;

  for (const line of lines) {
    if (areFencesBalanced && FENCE_REG_EXP.test(line)) {
      isInsideFence = !isInsideFence;
    }

    const tagMatch = isInsideFence ? null : /^\s*@(?<tag>\w+)\s?(?<rest>.*)$/.exec(line);
    if (tagMatch?.groups) {
      const tag = tagMatch.groups['tag'] ?? '';
      kinds.push(TAG_ALIASES[tag] ?? tag);
      blocks.push([tagMatch.groups['rest'] ?? '']);
      continue;
    }

    blocks.at(-1)?.push(line);
  }

  const parts = blocks.map((block, index) => toPart(kinds[index] ?? DESCRIPTION_PART, block.join('\n').trim()));
  return {
    parts: parts.filter((part) => (part.kind === DESCRIPTION_PART || COMPARED_TAGS.has(part.kind)) && normalizeText(part.text) !== ''),
    tags: new Set(kinds.slice(1))
  };
}

/**
 * Looks for an official part in the comments of its redeclarations.
 *
 * @param params - The redeclarations and the official part.
 * @returns The finding, or an empty array when one of the redeclarations holds the part.
 */
function findPart(params: FindPartParams): OfficialTsdocFinding[] {
  const { declaration: official, id, part } = params.officialPart;
  const sameLiteral = preferMatching(params.candidates, (candidate) => candidate.literal === official.literal);
  const overloads = preferMatching(sameLiteral, (candidate) => candidate.parameterNames.join(',') === official.parameterNames.join(','));
  const partsByOverload = overloads.map((candidate) => getSameParts({ candidate, official, part }));

  if (partsByOverload.flat().some((candidatePart) => isHeldBy(part, candidatePart))) {
    return [];
  }

  const typingsText = partsByOverload.find((candidateParts) => candidateParts.length > 0)?.map((candidatePart) => candidatePart.text).join('\n') ?? '';
  return [{ hash: hashPart(part.text), id, isAbsent: typingsText === '', officialText: part.text, typingsText }];
}

function getContainerMembers(members: readonly Node[], containerKey: string, sourceFile: SourceFile): DocumentedDeclaration[] {
  return members.map((node) => getDeclaration(node, `${containerKey}.${getMemberName(node, sourceFile)}`, sourceFile));
}

function getDeclaration(node: Node, key: string, sourceFile: SourceFile): DocumentedDeclaration {
  const parameters = 'parameters' in node ? node.parameters as readonly ParameterDeclaration[] : [];
  const firstType = parameters[0]?.type;
  return {
    key,
    literal: firstType && isLiteralTypeNode(firstType) && isStringLiteral(firstType.literal) ? firstType.literal.text : null,
    parameterNames: parameters.map((parameter) => parameter.name.getText(sourceFile)).filter((name) => name !== 'this'),
    ...parseTsdoc(getTsdoc(node, sourceFile))
  };
}

function getMemberName(node: Node, sourceFile: SourceFile): string {
  if (isConstructorDeclaration(node)) {
    return CONSTRUCTOR_NAME;
  }

  if (node.kind === SyntaxKind.CallSignature) {
    return CALL_SIGNATURE_NAME;
  }

  if (node.kind === SyntaxKind.IndexSignature) {
    return INDEX_SIGNATURE_NAME;
  }

  const name = 'name' in node ? node.name as Node : node;
  return isIdentifier(name) || isStringLiteral(name) ? stripTypingsSuffix(name.text) : name.getText(sourceFile);
}

function getModuleDeclarations(statement: Statement, prefix: string, sourceFile: SourceFile): DocumentedDeclaration[] {
  if (!isModuleDeclaration(statement) || !statement.body || !isModuleBlock(statement.body)) {
    return [];
  }

  let bodyPrefix = `${prefix}${statement.name.text}.`;
  if (isStringLiteral(statement.name)) {
    if (statement.name.text !== 'obsidian') {
      return [];
    }
    bodyPrefix = '';
  }

  return statement.body.statements.flatMap((child) => getStatementDeclarations(child, bodyPrefix, sourceFile));
}

function getSameParts(params: GetSamePartsParams): TsdocPart[] {
  const { candidate, official, part } = params;
  const kinds = new Set([part.kind, ...(ALTERNATIVE_KINDS[part.kind] ?? [])]);
  const partsOfKind = candidate.parts.filter((candidatePart) => kinds.has(candidatePart.kind));

  if (!part.name) {
    return partsOfKind;
  }

  const sameName = partsOfKind.filter((candidatePart) => candidatePart.name === part.name);
  if (sameName.length > 0) {
    return sameName;
  }

  // A renamed parameter is found by its position. The official comment may name a parameter that the signature does not
  // have, and then the position among the documented ones stands in.
  const signaturePosition = official.parameterNames.indexOf(part.name);
  const documentedNames = official.parts.filter((officialPart) => officialPart.kind === part.kind).map((officialPart) => officialPart.name);
  const position = signaturePosition === -1 ? documentedNames.indexOf(part.name) : signaturePosition;
  return partsOfKind.filter((candidatePart) => candidatePart.name === candidate.parameterNames[position]);
}

function getStatementDeclarations(statement: Statement, prefix: string, sourceFile: SourceFile): DocumentedDeclaration[] {
  if (isModuleDeclaration(statement)) {
    return getModuleDeclarations(statement, prefix, sourceFile);
  }

  if (isVariableStatement(statement)) {
    return statement.declarationList.declarations.flatMap((declaration) => {
      const key = prefix + stripTypingsSuffix(declaration.name.getText(sourceFile));
      const members = declaration.type && isTypeLiteralNode(declaration.type) ? declaration.type.members : [];
      return [getDeclaration(statement, key, sourceFile), ...getContainerMembers(members, key, sourceFile)];
    });
  }

  if (isClassDeclaration(statement) || isInterfaceDeclaration(statement) || isEnumDeclaration(statement)) {
    const key = prefix + stripTypingsSuffix(statement.name?.text ?? '');
    return [getDeclaration(statement, key, sourceFile), ...getContainerMembers(statement.members, key, sourceFile)];
  }

  if (isTypeAliasDeclaration(statement)) {
    const key = prefix + stripTypingsSuffix(statement.name.text);
    const members = isTypeLiteralNode(statement.type) ? statement.type.members : [];
    return [getDeclaration(statement, key, sourceFile), ...getContainerMembers(members, key, sourceFile)];
  }

  return isFunctionDeclaration(statement)
    ? [getDeclaration(statement, prefix + stripTypingsSuffix(statement.name?.text ?? ''), sourceFile)]
    : [];
}

function getTsdoc(node: Node, sourceFile: SourceFile): string {
  const ranges = getLeadingCommentRanges(sourceFile.text, node.getFullStart()) ?? [];
  let tsdoc = '';
  for (const range of ranges) {
    const comment = sourceFile.text.slice(range.pos, range.end);
    if (comment.startsWith(TSDOC_START)) {
      tsdoc = comment;
    }
  }
  return tsdoc;
}

function isHeldBy(officialPart: TsdocPart, typingsPart: TsdocPart): boolean {
  return officialPart.kind === 'since'
    ? officialPart.text.trim() === typingsPart.text.trim()
    : ` ${normalizeText(typingsPart.text)} `.includes(` ${normalizeText(officialPart.text)} `);
}

function isTopLevelKey(key: string): boolean {
  return !key.replace(GLOBAL_PREFIX, '').includes('.');
}

function preferMatching<T>(items: readonly T[], checkMatch: (item: T) => boolean): readonly T[] {
  const matching = items.filter((item) => checkMatch(item));
  return matching.length > 0 ? matching : items;
}

/**
 * Drops the suffix that keeps a redeclaration apart from the official one: `IconName__`, `constructor2__`, `index__`.
 *
 * @param name - The name.
 * @returns The official name.
 */
function stripTypingsSuffix(name: string): string {
  if (/^constructor\d*__$/.test(name)) {
    return CONSTRUCTOR_NAME;
  }
  return name === 'index__' ? INDEX_SIGNATURE_NAME : name.replace(/__$/, '');
}

function toPart(kind: string, text: string): TsdocPart {
  if (kind !== 'param' && kind !== 'typeParam') {
    return { kind, name: '', text };
  }

  const match = /^(?:\{[^}]*\}\s*)?(?<name>[\w$.[\]]+)\s*(?:-\s*)?(?<text>[\s\S]*)$/.exec(text);
  return { kind, name: match?.groups?.['name'] ?? '', text: match?.groups?.['text'] ?? text };
}
