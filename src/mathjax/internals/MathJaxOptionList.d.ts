/**
 * MathJax options for rendering math expressions.
 *
 * @see {@link https://docs.mathjax.org/en/latest/web/convert.html#conversion-options}
 *
 * @public
 * @unofficial
 */
export interface MathJaxOptionList {
  /**
   * The width of the container, in pixels.
   *
   * @default 80 times the `ex` value
   */
  containerWidth?: number;
  /**
   * Whether the math is in display-mode or not (for TeX input).
   *
   * @default `true`
   */
  display?: boolean;
  /**
   * The number of pixels in an em for the surrounding font.
   *
   * @default `16`
   */
  em?: number;
  /**
   * The number of pixels in an ex for the surrounding font.
   *
   * @default `8`
   */
  ex?: number;
  /**
   * A font family name to be used for mtext and merror elements when their fonts are set to be inherited (via the mtextInheritFont or merrorInheritFont configuration options).
   *
   * @default `''`
   */
  family?: string;
  /**
   * The scaling factor to apply to the resulting conversion.
   *
   * @default `1`
   */
  scale?: number;
}
