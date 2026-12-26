import type { getWorkspaceWindowConstructor } from '../implementations/constructors/augmentations/getWorkspaceWindowConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A popout window in the workspace.
   *
   * @since 0.15.4
   */
  interface WorkspaceWindow extends WorkspaceContainer {
    /**
     * Function that releases the native window, or `null` once {@link WorkspaceWindow.destroyWindow} has called it.
     *
     * @unofficial
     */
    childWindowCleanup?: (() => void) | null;

    /**
     * The document of the popout.
     *
     * @official
     */
    doc: Document;

    /**
     * The last bounds of the window while it was not maximized, minimized or full screen.
     *
     * @unofficial
     */
    size: Partial<Record<'height' | 'width' | 'x' | 'y', number>>;

    /**
     * The window of the popout.
     *
     * @official
     */
    win: Window;

    /**
     * Closes the popout window, detaching its leaves.
     *
     * @unofficial
     */
    close(): void;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getWorkspaceWindowConstructor} from `obsidian-typings/implementations`.
     *
     * @param workspace - The workspace.
     * @param id - The id.
     * @param size - The size.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor4__?(workspace: Workspace, id?: string, size?: Record<string, number>): this;

    /**
     * Cleans up style relaying, closes the window and emits the window-close event.
     *
     * @unofficial
     */
    destroyWindow(): void;

    /**
     * Updates the stored window size from the current Electron window bounds.
     *
     * @unofficial
     */
    updateSize(): void;

    /**
     * Updates the window title from the most recent leaf.
     *
     * @unofficial
     */
    updateTitle(): void;
  }
}
