import type { IconName } from 'obsidian';

/**
 * The header of a suggest modal.
 *
 * @public
 * @unofficial
 */
export interface SuggestModalHeader {
  /** The icon of the header. */
  icon?: IconName;

  /** The label of the header. */
  label: string;

  /** The tooltip of the header. */
  tooltip?: string;
}
