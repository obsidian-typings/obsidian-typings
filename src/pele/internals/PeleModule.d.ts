import type { PeleDiagram } from './PeleDiagram.d.ts';
import type { PeleError } from './PeleError.d.ts';
import type { PeleHandle } from './PeleHandle.d.ts';
import type { PeleModel } from './PeleModel.d.ts';
import type { PeleMountOptions } from './PeleMountOptions.d.ts';
import type { PeleParseOptions } from './PeleParseOptions.d.ts';
import type { PeleRenderOptions } from './PeleRenderOptions.d.ts';
import type { PeleRenderResult } from './PeleRenderResult.d.ts';
import type { PeleZoom } from './PeleZoom.d.ts';
import type { PeleZoomOptions } from './PeleZoomOptions.d.ts';

/**
 * The Pele library, which draws Mermaid diagrams.
 *
 * @public
 * @unofficial
 */
export interface PeleModule {
  /** The error class. */
  PeleError: new (message: string, code?: string, details?: Partial<PeleError>) => PeleError;

  /**
   * Detect the type of a diagram.
   *
   * @param source - The source.
   * @returns The Pele name of the type, or `null`.
   */
  detectType(source: string): null | string;

  /**
   * Let a diagram be zoomed.
   *
   * @param el - The element that holds it.
   * @param options - The options.
   * @returns Zooms the diagram.
   */
  enableZoom(el: HTMLElement, options?: PeleZoomOptions): PeleZoom;

  /** Forget the measured widths of texts. */
  forgetTextWidths(): void;

  /**
   * Draw a diagram in an element and keep it up to date.
   *
   * @param el - The element.
   * @param source - The source.
   * @param options - The options.
   * @returns The mounted diagram.
   */
  mount(el: HTMLElement, source: string, options?: PeleMountOptions): PeleHandle;

  /**
   * Parse a diagram.
   *
   * @param source - The source.
   * @param options - The options.
   * @returns The parsed diagram.
   */
  parse(source: string, options?: PeleParseOptions): PeleModel;

  /**
   * Register diagram types.
   *
   * @param diagrams - The diagram types.
   */
  register(...diagrams: PeleDiagram[]): void;

  /**
   * Check whether a diagram type is registered.
   *
   * @param type - The Pele name of the type.
   * @returns Whether it is.
   */
  registered(type: string): boolean;

  /**
   * Render a diagram.
   *
   * @param source - The source, or a parsed diagram.
   * @param options - The options.
   * @returns The rendered diagram.
   */
  render(source: PeleModel | string, options?: PeleRenderOptions): PeleRenderResult;

  /**
   * Check whether a diagram can be drawn.
   *
   * @param source - The source.
   * @returns Whether it can.
   */
  supports(source: string): boolean;
}
