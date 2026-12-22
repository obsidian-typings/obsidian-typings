import type { MarkdownViewModeType } from 'obsidian';

import type { PropertiesDisplay } from './PropertiesDisplay.d.ts';

/**
 * State of a markdown view, as returned by `MarkdownView.getState()`.
 *
 * @public
 * @unofficial
 */
export interface MarkdownViewState extends Record<string, unknown> {
  /**
   * State of the embedded backlinks component, present only while it is shown.
   */
  backlinkOpts?: unknown;

  /**
   * Whether the embedded backlinks are shown. `null` follows the setting of the backlinks plugin.
   */
  backlinks: boolean | null;

  /**
   * Path of the file in the view, absent when no file is open.
   */
  file?: string;

  /** Whether the inline title is shown. `null` follows the app setting. */
  inlineTitle: boolean | null;

  /**
   * Current mode of the view.
   */
  mode: MarkdownViewModeType;

  /** How the view shows the properties. `null` follows the app setting. */
  propertiesDisplay?: null | PropertiesDisplay;

  /**
   * Whether the editor is in source mode rather than live preview.
   */
  source: boolean;
}
