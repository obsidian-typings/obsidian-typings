import type { PeleMath } from './PeleMath.d.ts';
import type { PeleParseOptions } from './PeleParseOptions.d.ts';

/**
 * Options for rendering a diagram.
 *
 * @public
 * @unofficial
 */
export interface PeleRenderOptions extends PeleParseOptions {
  /** The font family. */
  fontFamily?: string;

  /** The monospace font family. */
  fontFamilyMono?: string;

  /** The prefix of the ids in the SVG. */
  idPrefix?: string;

  /** The largest width. */
  maxWidth?: number;

  /** The longest SVG, in characters. */
  outputLimit?: number;

  /** Whether the SVG fits its container. */
  responsive?: boolean;

  /**
   * Get an icon.
   *
   * @param name - The name of the icon.
   * @returns The icon.
   */
  icons?(name: string): unknown;

  /**
   * Draw a formula.
   *
   * @param source - The formula.
   * @param style - The style.
   * @returns The drawn formula, or `null` when it cannot be drawn yet.
   */
  math?(source: string, style: string): null | PeleMath;
}
