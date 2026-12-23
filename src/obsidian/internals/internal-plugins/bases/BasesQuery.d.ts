import type {
  BasesConfigFileFilter,
  BasesPropertyId
} from 'obsidian';

import type { BasesFilter } from './BasesFilter.d.ts';
import type { BasesFormula } from './BasesFormula.d.ts';
import type { BasesProperty } from './BasesProperty.d.ts';
import type { BasesSubView } from './BasesSubView.d.ts';

/**
 * Bases query.
 *
 * @public
 * @unofficial
 */
export interface BasesQuery {
  /**
   * The filters that apply to every view.
   */
  filters?: BasesFilter;

  /**
   * The formulas.
   */
  formulas: Record<string, BasesFormula>;

  /**
   * The folder new items are created in.
   */
  newItemFolder?: string;

  /**
   * The template new items are created from.
   */
  newItemTemplate?: string;

  /**
   * The properties.
   */
  properties: Record<string, BasesProperty>;

  /**
   * The summary formulas, by name.
   */
  summaryFormulas?: Record<string, BasesFormula>;

  /**
   * The unrecognized data.
   */
  unrecognizedData: object;

  /**
   * The views.
   */
  views: BasesSubView[];

  /**
   * Clones the query.
   *
   * @returns The cloned query.
   */
  clone(): this;

  /**
   * Creates a new instance.
   *
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor__?(): this;

  /**
   * Deletes a summary formula, and every use of it in the views.
   *
   * @param name - The name of the summary formula.
   */
  deleteSummaryFormula(name: string): void;

  /**
   * Gets the property config.
   *
   * @param key - The property key.
   * @returns The property configuration.
   */
  getPropertyConfig(key: string): BasesProperty;

  /**
   * Gets the serializable data.
   *
   * @returns The serializable data object.
   */
  getSerializable(): object;

  /**
   * Gets a summary formula. A name the query does not define is looked up among the built-in summaries.
   *
   * @param property - The property to summarize.
   * @param name - The name of the summary formula.
   * @returns The summary formula, or `null` if there is none.
   */
  getSummaryFormula(property: BasesPropertyId, name: string): BasesFormula | null;

  /**
   * Gets the view config.
   *
   * @param name - The view name. Defaults to the first view.
   * @returns The view configuration, or `null` if there is no such view.
   */
  getViewConfig(name?: string): BasesSubView | null;

  /**
   * Removes a formula.
   *
   * @param key - The formula key to remove.
   */
  removeFormula(key: string): void;

  /**
   * Renames a summary formula, and every use of it in the views.
   *
   * @param oldName - The current name.
   * @param newName - The new name.
   */
  renameSummaryFormula(oldName: string, newName: string): void;

  /**
   * Saves the query.
   */
  save(): void;

  /**
   * Saves the query.
   *
   * @param query - The query instance to save.
   */
  saveFn(query: this): void;

  /**
   * Sets the filters of the query and of one of its views, and saves the query.
   *
   * @param globalFilter - The filter that applies to every view. A missing filter removes the current one.
   * @param viewName - The name of the view. An empty name is the first view.
   * @param viewFilter - The filter of that view. A missing filter removes the current one.
   * @throws When there is no such view.
   */
  setFilters(globalFilter: BasesConfigFileFilter | undefined, viewName: string, viewFilter: BasesConfigFileFilter | undefined): void;

  /**
   * Sets the formulas.
   *
   * @param formulas - The formulas to set.
   */
  setFormulas(formulas: Record<string, BasesFormula>): void;

  /**
   * Sets a summary formula, and saves the query.
   *
   * @param name - The name of the summary formula.
   * @param formula - The formula, or `null` to remove it.
   */
  setSummaryFormula(name: string, formula: BasesFormula | null): void;
}
