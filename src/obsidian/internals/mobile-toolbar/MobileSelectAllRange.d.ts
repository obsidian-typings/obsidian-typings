/**
 * What the "Select all" key selects next.
 *
 * @public
 * @unofficial
 */
export interface MobileSelectAllRange {
  /** The start. */
  from: number;

  /** Where the cursor was before the first step. */
  head: number;

  /** Whether the whole note is selected, or only the block. */
  step: 'all' | 'block';

  /** The end. */
  to: number;
}
