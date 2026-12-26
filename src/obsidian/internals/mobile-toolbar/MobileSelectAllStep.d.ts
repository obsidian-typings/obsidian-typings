import type { Text } from '@codemirror/state';

import type { MobileSelectAllRange } from './MobileSelectAllRange.d.ts';

/**
 * The last step of the "Select all" key.
 *
 * @public
 * @unofficial
 */
export interface MobileSelectAllStep extends MobileSelectAllRange {
  /** The document it was made in. */
  doc: Text;
}
