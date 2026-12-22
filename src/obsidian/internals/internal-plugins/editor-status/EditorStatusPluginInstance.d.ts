import type {
  App,
  MarkdownView
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { EditorStatusPlugin } from './EditorStatusPlugin.d.ts';

/**
 * Plugin instance for editor status, displaying editor information in the status bar.
 *
 * @public
 * @unofficial
 */
export interface EditorStatusPluginInstance extends InternalPluginInstance<EditorStatusPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: true;

  /**
   * Whether this plugin is hidden from the plugin list in settings.
   */
  hiddenFromList: true;

  /**
   * Reference to the editor status plugin registration.
   */
  plugin: EditorStatusPlugin;

  /**
   * Gets the active Markdown view.
   *
   * @returns The view, or `null` when the active file view is not a Markdown view.
   */
  getActiveView(): MarkdownView | null;

  /**
   * Gets the mode of the active Markdown view.
   *
   * @returns The mode, or an empty string when there is no active Markdown view.
   */
  getStatus(): '' | 'edit' | 'read' | 'source';

  /**
   * Shows the menu to switch the mode of the active Markdown view, for a click on the status bar item.
   *
   * @param evt - The click.
   */
  onClick(evt: MouseEvent): void;

  /**
   * Switches the mode of the active Markdown view.
   *
   * @param status - The mode.
   */
  setStatus(status: 'edit' | 'read' | 'source'): Promise<void>;

  /**
   * Shows the mode of the active Markdown view in the status bar item, or hides it when there is none.
   */
  updateStatus(): void;
}
