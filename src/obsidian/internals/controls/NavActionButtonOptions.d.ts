import type { IconName } from 'obsidian';

/**
 * Options for an action added for an existing button.
 *
 * @public
 * @unofficial
 */
export interface NavActionButtonOptions {
  /** The icon to use when the button has none. */
  icon: IconName;

  /** The title to use when the button has none. */
  title: string;
}
