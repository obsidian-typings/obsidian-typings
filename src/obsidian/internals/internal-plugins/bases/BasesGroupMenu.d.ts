import type {
  BasesViewConfig,
  Component,
  QueryController
} from 'obsidian';

/**
 * Bases view controller group menu.
 *
 * @public
 * @unofficial
 */
export interface BasesGroupMenu extends Component {
  /** The query controller the menu belongs to. */
  queryController: QueryController;

  /** Open the menu. On a phone it opens as a page of the display menu. */
  open(): void;

  /**
   * Enable or disable the toolbar button.
   *
   * @param enabled - Whether the button is enabled.
   */
  setEnabled(enabled: boolean): void;

  /**
   * Update the toolbar button and the open page for a view configuration.
   *
   * @param viewConfig - The configuration of the shown view.
   */
  updateQuery(viewConfig: BasesViewConfig): void;
}
