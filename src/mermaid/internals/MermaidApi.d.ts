import type { MermaidConfig } from './MermaidConfig.d.ts';
import type { RenderResult } from './RenderResult.d.ts';

/**
 * The `mermaidAPI` object of the Mermaid compatible object.
 *
 * @public
 * @unofficial
 */
export interface MermaidApi {
  /**
   * Get the configuration.
   *
   * @returns A copy of the configuration.
   */
  getConfig(): MermaidConfig;

  /**
   * Render a diagram.
   *
   * @param id - The id of the SVG.
   * @param text - The source.
   * @param callback - Called with the SVG.
   * @returns A promise with the result, or nothing with a callback.
   */
  render(id: string, text: string, callback?: (svg: string) => void): Promise<RenderResult> | void;

  /**
   * Change the configuration.
   *
   * @param config - The options to change.
   */
  setConfig(config: MermaidConfig): void;
}
