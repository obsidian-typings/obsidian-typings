import type { PeleRenderOptions } from './PeleRenderOptions.d.ts';

/**
 * A diagram type Pele knows.
 *
 * @public
 * @unofficial
 */
export interface PeleDiagram {
  /** Whether comments are kept in the source. */
  keepComments?: boolean;

  /** Whether the diagram type can hold formulas. */
  math?: boolean;

  /** The section of the configuration it reads. */
  section?: string;

  /** The name of the diagram type. */
  type: string;

  /**
   * Parse a diagram.
   *
   * @param source - The source.
   * @param config - The configuration.
   * @param title - The title.
   * @param lineOffset - The number of lines before the source.
   * @param options - The options.
   * @returns The model.
   */
  parse(source: string, config: Record<string, unknown>, title: string | undefined, lineOffset: number, options: unknown): unknown;

  /**
   * Render a diagram.
   *
   * @param model - The model.
   * @param config - The configuration.
   * @param options - The options.
   * @returns The rendered diagram.
   */
  render(model: unknown, config: Record<string, unknown>, options: PeleRenderOptions): unknown;
}
