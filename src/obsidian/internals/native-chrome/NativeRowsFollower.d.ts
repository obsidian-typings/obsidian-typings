/**
 * Receives the changes of a native result list.
 *
 * @public
 * @unofficial
 */
export interface NativeRowsFollower {
  /**
   * Get the number of rows in one page.
   *
   * @returns The number, or `null`.
   */
  getPageSize(): null | number;

  /** Called when the rows change. */
  onChange(): void;

  /**
   * Called when another row is chosen.
   *
   * @param index - The index of the row.
   */
  onChoose(index: number): void;
}
