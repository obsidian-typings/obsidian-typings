import type {
  App,
  Modal,
  TFile
} from 'obsidian';

import type { ExtractConstructor } from '../../constructors/ExtractConstructor.d.ts';
import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { QuickSwitcherModal } from './QuickSwitcherModal.d.ts';
import type { QuickSwitcherState } from './QuickSwitcherState.d.ts';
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
   * Open a modal that searches the actions of the menu of a file.
   *
   * @param file - The file.
   * @param backState - The state the quick switcher is restored to when going back, or `null` for no back button.
   * @returns Whether the menu had actions.
   */
  searchFileMenu(file: TFile, backState: null | QuickSwitcherState): boolean;

  /**
   * Close the open modal, and open another.
   *
   * @param modal - The modal.
   */
  show(modal: Modal): void;

  /**
   * Open the quick switcher.
   *
   * @param state - The state to restore, or `null`.
   */
  showFiles(state: null | QuickSwitcherState): void;
}
