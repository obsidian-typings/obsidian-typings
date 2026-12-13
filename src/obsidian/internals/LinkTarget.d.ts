import type { TFile } from 'obsidian';

import type { ParsedLinktext } from './ParsedLinktext.d.ts';

/**
 * The target of an internal link, with the file it resolves to.
 *
 * @public
 * @unofficial
 */
export interface LinkTarget extends ParsedLinktext {
  /** The file the link resolves to, or `null` if it is unresolved. */
  file: null | TFile;
}
