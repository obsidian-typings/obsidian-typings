import type {
  App,
  Modal
} from 'obsidian';

import type { ExtractConstructor } from '../../constructors/ExtractConstructor.d.ts';
import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { QuickSwitcherModal } from './QuickSwitcherModal.d.ts';
import type { SwitcherPlugin } from './SwitcherPlugin.d.ts';
import type { SwitcherPluginOptions } from './SwitcherPluginOptions.d.ts';

/**
 * Plugin instance for the quick switcher, providing fuzzy file search and navigation.
 *
 * @public
 * @unofficial
 */
export interface SwitcherPluginInstance extends InternalPluginInstance<SwitcherPlugin> {
  /**
   * The open modal, the quick switcher or the search of a file menu, or `null` if none is open.
   */
  activeModal: Modal | null;

  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: true;

  /**
   * The plugin's options.
   */
  options: SwitcherPluginOptions;

  /**
   * Reference to the switcher plugin registration.
   */
  plugin: SwitcherPlugin;

  /**
   * The quick-switcher modal constructor, called as `new QuickSwitcherModal(app, options)`.
   */
  QuickSwitcherModal: ExtractConstructor<QuickSwitcherModal>;

  /**
   * Handles a settings change made externally (e.g. by Sync).
   *
   * @returns A promise that resolves when the change has been handled.
   */
  onExternalSettingsChange(): Promise<void>;

  /**
   * Opens the quick switcher.
   *
   * @returns A promise that resolves when the switcher is open.
   */
  onOpen(): Promise<void>;

  /**
   * Close the open modal, and open another.
   *
   * @param modal - The modal.
   */
  show(modal: Modal): void;

  /**
   * Open the quick switcher.
   *
   * @returns The modal.
   */
  showFiles(): QuickSwitcherModal;
}
