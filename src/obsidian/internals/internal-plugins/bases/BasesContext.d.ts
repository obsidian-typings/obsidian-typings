import type {
  App,
  BasesEntry,
  TFile
} from 'obsidian';

import type { BasesFilter } from './BasesFilter.d.ts';
import type { BasesFormula } from './BasesFormula.d.ts';

/**
 * Bases context
 *
 * @public
 * @unofficial
 */
export interface BasesContext {
  /**
   * The entry of the file the query is evaluated against, or `null` if there is no such file.
   */
  _local: BasesEntry | null;

  /**
   * Reference to the app instance.
   */
  app: App;

  /**
   * The combined filter of the query and its view, or `null` if neither has one.
   */
  filter: BasesFilter | null;

  /**
   * The formulas, by name.
   */
  formulas: Record<string, BasesFormula>;

  /**
   * The same entry as {@link BasesContext._local}. Reading it sets {@link BasesContext.localUsed}.
   */
  readonly local: BasesEntry | null;

  /**
   * Whether {@link BasesContext.local} was read. Unset until then.
   */
  localUsed?: boolean;

  /**
   * Constructor.
   *
   * @param app - The app instance.
   * @param filter - The combined filter, or `null` if there is none.
   * @param formulas - The formulas, by name.
   * @param file - The file the query is evaluated against.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor__?(
    app: App,
    filter: BasesFilter | null,
    formulas: Record<string, BasesFormula>,
    file?: null | TFile
  ): this;

  /**
   * Creates a context with the same app, filter, formulas and file, and a new entry for the file.
   *
   * @returns The new context.
   */
  regenerateLocal(): BasesContext;
}
