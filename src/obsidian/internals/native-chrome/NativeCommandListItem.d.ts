import type { IconName } from 'obsidian';

/**
 * An item of the native command list. A {@link ControlButton} is one too.
 *
 * @public
 * @unofficial
 */
export interface NativeCommandListItem {
  /** Whether the item is active. */
  active?: boolean | undefined;

  /** Whether the item is enabled. `undefined` counts as enabled. */
  enabled?: boolean | undefined;

  /** The icon. */
  icon: IconName;

  /** The role of the toolbar button whose menu the item opens. */
  role?: string | undefined;

  /** The title. */
  title: string;

  /**
   * Called when the item is picked.
   *
   * @returns Any value.
   */
  onClick(): unknown;
}
