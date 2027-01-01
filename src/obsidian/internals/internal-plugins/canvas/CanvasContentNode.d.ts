import type { CanvasNodeBase } from './CanvasNodeBase.d.ts';

/**
 * Base of the canvas nodes that mount content, which are the file, text and web page nodes.
 *
 * @public
 * @unofficial
 */
export interface CanvasContentNode extends CanvasNodeBase {
  /**
   * Attach the node to the canvas DOM.
   *
   * @returns The result of attaching the node.
   */
  attach(): unknown;

  /**
   * Detach the node from the canvas DOM.
   *
   * @returns The result of detaching the node.
   */
  detach(): unknown;

  /**
   * Initialize the node after construction.
   *
   * @returns The result of initializing the node.
   */
  initialize(): unknown;

  /**
   * Mount the node's content into the content container.
   *
   * @returns The result of mounting the content.
   */
  mountContent(): unknown;

  /**
   * Perform cleanup before detaching the node.
   *
   * @returns The result of pre-detach cleanup.
   */
  preDetach(): unknown;

  /**
   * Unmount the node's content from the content container.
   *
   * @returns The result of unmounting the content.
   */
  unmountContent(): unknown;

  /**
   * Update the rendering breakpoint based on the node's current size.
   *
   * @returns The result of updating the breakpoint.
   */
  updateBreakpoint(arg1: unknown): unknown;
}
