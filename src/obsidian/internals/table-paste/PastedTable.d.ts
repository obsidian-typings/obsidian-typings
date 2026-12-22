import type { TableAlignment } from '../TableAlignment.d.ts';
import type { PastedTableArea } from './PastedTableArea.d.ts';
import type { TableCellCoordinates } from './TableCellCoordinates.d.ts';

/**
 * A grid of cells read from the clipboard. One row or one column is repeated over the area it is pasted in.
 *
 * @public
 * @unofficial
 */
export interface PastedTable {
  /** The alignment of each column, or `null` when the source has none. */
  alignment: null | TableAlignment[];

  /** Whether the grid is one cell. */
  readonly isSingleCell: boolean;

  /** The text of the cells, by row. */
  rows: string[][];

  /** What the grid was read from. */
  source: 'html' | 'markdown' | 'obsidian' | 'text';

  /**
   * Get the alignment of a column.
   *
   * @param column - The column in the area.
   * @returns The alignment, or `undefined` when there is none.
   */
  getAlignment(column: number): TableAlignment | undefined;

  /**
   * Get the text of a cell.
   *
   * @param row - The row in the area.
   * @param column - The column in the area.
   * @returns The text, or `undefined` outside the grid.
   */
  getCell(row: number, column: number): string | undefined;

  /**
   * Get the cell of the grid that goes to a cell of the area.
   *
   * @param row - The row in the area.
   * @param column - The column in the area.
   * @returns The row and the column in the grid, or `null` outside the grid.
   */
  getCellIndex(row: number, column: number): [row: number, column: number] | null;

  /**
   * Get the cells the grid covers.
   *
   * @param position - The cell it is pasted at.
   * @param selection - The selected cells, or `null`.
   * @returns The covered cells, which include the whole selection.
   */
  getPasteArea(position: TableCellCoordinates, selection: null | PastedTableArea): PastedTableArea;
}
