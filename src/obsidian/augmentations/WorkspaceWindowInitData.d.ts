import type { Dimensions } from '../internals/Dimensions.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Options for creating a popout window.
   */
  interface WorkspaceWindowInitData {
    /**
     * The suggested size of the window.
     *
     * @official
     */
    size?: Dimensions;

    /**
     * The x position of the window on the screen.
     *
     * @official
     */
    x?: number;

    /**
     * The y position of the window on the screen.
     *
     * @official
     */
    y?: number;
  }
}
