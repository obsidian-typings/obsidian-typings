import type { PeleMountOptions } from './PeleMountOptions.d.ts';
import type { PeleRenderResult } from './PeleRenderResult.d.ts';
import type { PeleZoom } from './PeleZoom.d.ts';

/**
 * A diagram mounted in an element.
 *
 * @public
 * @unofficial
 */
export interface PeleHandle {
  /** The last error, or `undefined`. */
  readonly error: unknown;

  /** The drawn diagram. */
  readonly result: PeleRenderResult | undefined;

  /** The source of the diagram. */
  readonly source: string;

  /** Zooms the diagram. */
  readonly zoom: PeleZoom | undefined;

  /** Stop updating the diagram. */
  destroy(): void;

  /** Draw the diagram again if its size or its fonts changed. */
  refresh(): void;

  /**
   * Draw another diagram.
   *
   * @param source - The source.
   * @param options - The options.
   */
  update(source: string, options?: PeleMountOptions): void;
}
