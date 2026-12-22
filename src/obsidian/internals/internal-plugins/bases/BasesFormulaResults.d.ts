import type {
  FormulaContext,
  Value
} from 'obsidian';

import type { BasesFormula } from './BasesFormula.d.ts';

/**
 * Evaluates the formulas of a base for one context and caches their values.
 *
 * @public
 * @unofficial
 */
export interface BasesFormulaResults {
  /** The computed values, keyed by formula name. A formula that is being computed holds a symbol, which is how a loop is detected. */
  cachedFormulaOutputs: Record<string, null | symbol | Value>;

  /** The context the formulas are evaluated in, which is the entry itself for a result row. */
  ctx: FormulaContext;

  /** The formulas, keyed by name. */
  formulas: Record<string, BasesFormula>;

  /**
   * Constructor.
   *
   * @param ctx - The context the formulas are evaluated in.
   * @param formulas - The formulas, keyed by name.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor__?(ctx: FormulaContext, formulas: Record<string, BasesFormula>): this;

  /**
   * Get the value of a formula, computing it on the first call.
   *
   * @param name - The name of the formula, matched case-insensitively.
   * @returns The value, or `null` when there is no such formula.
   */
  getFormulaValue(name: string): null | Value;
}
