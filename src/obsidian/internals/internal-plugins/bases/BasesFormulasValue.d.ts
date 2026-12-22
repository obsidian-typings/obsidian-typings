import type {
  NotNullValue,
  Value
} from 'obsidian';

import type { BasesFormulaResults } from './BasesFormulaResults.d.ts';

/**
 * Value of the `formula` identifier, whose keys are the formulas of the base.
 *
 * @public
 * @unofficial
 */
export interface BasesFormulasValue extends NotNullValue {
  /** The values of the formulas. */
  formulaResults: BasesFormulaResults;

  /**
   * Get the names of the formulas.
   *
   * @returns The names.
   */
  keys(): string[];

  /**
   * Get the value of a formula.
   *
   * @param key - The name of the formula.
   * @returns The value, or `null` when there is no such formula.
   */
  objectAccess(key: string): null | Value;
}
