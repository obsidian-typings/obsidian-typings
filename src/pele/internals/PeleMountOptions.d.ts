import type { PeleRenderOptions } from './PeleRenderOptions.d.ts';
import type { PeleRenderResult } from './PeleRenderResult.d.ts';
import type { PeleZoomOptions } from './PeleZoomOptions.d.ts';

/**
 * Options for mounting a diagram in an element.
 *
 * @public
 * @unofficial
 */
export interface PeleMountOptions extends PeleRenderOptions {
  /** Whether links work. */
  links?: boolean;

  /** The URL schemes that links may use. */
  linkSchemes?: string[];

  /** Whether and how the diagram can be zoomed. */
  zoom?: boolean | PeleZoomOptions;

  /**
   * Called when the diagram cannot be drawn.
   *
   * @param error - The error.
   */
  onError?(error: unknown): void;

  /**
   * Called when the diagram has been drawn.
   *
   * @param result - The drawn diagram.
   */
  onRender?(result: PeleRenderResult): void;

  /**
   * Make the SVG safe.
   *
   * @param svg - The SVG.
   * @returns The safe elements.
   */
  sanitize?(svg: string): DocumentFragment;
}
