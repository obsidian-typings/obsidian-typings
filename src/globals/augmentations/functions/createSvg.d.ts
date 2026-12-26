export {};

declare global {
  /**
   * Creates a new svg element such as `<svg>`, `<circle>`, `<rect>`, etc.
   *
   * @param tag - The tag name of the element to create.
   * @param o - The options, or a CSS class to add.
   * @param callback - Called with the new element before it is appended to the parent.
   * @returns The created element.
   * @example
   * ```ts
   * createSvg('svg', { cls: 'foo bar' }, (svg) => {
   *     svg.createSvg('circle');
   * });
   * ```
   * @official
   */
  function createSvg<K extends keyof SVGElementTagNameMap>(
    tag: K,
    o?: string | SvgElementInfo,
    callback?: (el: SVGElementTagNameMap[K]) => void
  ): SVGElementTagNameMap[K];
}
