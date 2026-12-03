import type { MermaidApi } from './MermaidApi.d.ts';
import type { MermaidConfig } from './MermaidConfig.d.ts';
import type { ParseOptions } from './ParseOptions.d.ts';
import type { ParseResult } from './ParseResult.d.ts';
import type { RenderResult } from './RenderResult.d.ts';

/**
 * Mermaid compatible object for rendering diagrams and charts. Since Obsidian 1.16.0 it draws them with Pele, and has only the members below.
 *
 * @public
 * @unofficial
 */
export interface Mermaid {
  /** The older rendering API. */
  mermaidAPI: MermaidApi;

  /**
   * Initialize Mermaid with the given configuration.
   *
   * @param config - The configuration options.
   */
  initialize(config?: MermaidConfig): void;

  /**
   * Parse a Mermaid diagram definition.
   *
   * @param text - The diagram text to parse.
   * @param parseOptions - Options for parsing.
   * @returns A promise resolving to the parse result, or `false` if parsing failed.
   */
  parse(text: string, parseOptions?: ParseOptions): Promise<false | ParseResult>;

  /**
   * Render a Mermaid diagram.
   *
   * @param id - The ID for the rendered diagram.
   * @param text - The diagram text to render.
   * @returns A promise resolving to the render result.
   */
  render(id: string, text: string): Promise<RenderResult>;
}
