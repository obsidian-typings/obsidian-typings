import type { PeleZoomLabels } from './PeleZoomLabels.d.ts';

/**
 * Options for zooming a diagram.
 *
 * @public
 * @unofficial
 */
export interface PeleZoomOptions {
  /** Whether a diagram that fits can be zoomed too. */
  always?: boolean;

  /** Whether to show the zoom buttons. */
  controls?: boolean;

  /** The labels of the zoom buttons. */
  labels?: PeleZoomLabels;

  /** The largest scale. */
  maxScale?: number;
}
