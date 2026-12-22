import type {
  BasesViewConfig,
  QueryController
} from 'obsidian';

import type { BasesFilterMenu } from './BasesFilterMenu.d.ts';
import type { BasesGroupMenu } from './BasesGroupMenu.d.ts';
import type { BasesPropertyMenu } from './BasesPropertyMenu.d.ts';
import type { BasesResultsMenu } from './BasesResultsMenu.d.ts';
import type { BasesSortMenu } from './BasesSortMenu.d.ts';

/**
 * Bases view controller display menu, whose page leads to the filter, sort, group, property and results menus.
 *
 * @public
 * @unofficial
 */
export interface BasesDisplayMenu {
  /** The query controller the menu belongs to. */
  queryController: QueryController;

  /**
   * Open the display menu on the page of another menu.
   *
   * @param menu - The menu whose page is shown.
   */
  open(menu: BasesFilterMenu | BasesGroupMenu | BasesPropertyMenu | BasesResultsMenu | BasesSortMenu): void;

  /**
   * Update the toolbar button and the open page for a view configuration.
   *
   * @param viewConfig - The configuration of the shown view.
   * @param hasError - Whether the query has an error.
   */
  updateQuery(viewConfig: BasesViewConfig, hasError: boolean): void;
}
