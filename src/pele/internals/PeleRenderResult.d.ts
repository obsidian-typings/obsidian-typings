import type { PeleLink } from './PeleLink.d.ts';

/**
 * A rendered diagram.
 *
 * @public
 * @unofficial
 */
export interface PeleRenderResult {
  /** The height. */
  height: number;

  /** The links in the diagram. */
  links: PeleLink[];

  /** The Mermaid name of the diagram type. */
  mermaidType: string;

  /** The SVG. */
  svg: string;

  /** The Pele name of the diagram type. */
  type: string;

  /** The width. */
  width: number;
}
