/**
 * Result of rendering a Mermaid diagram.
 *
 * @public
 * @unofficial
 */
export interface RenderResult {
  /** The type of the diagram. */
  diagramType: string;

  /** The rendered SVG string. */
  svg: string;

  /**
   * Does nothing. Kept so that code written for Mermaid still works.
   *
   * @param element - The rendered SVG element.
   */
  bindFunctions?(element: Element): void;
}
