import type { getWorkspaceRootConstructor } from '../implementations/constructors/augmentations/getWorkspaceRootConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * The root split of the workspace in the main window, which contains the main area.
   *
   * @since 0.15.2
   */
  interface WorkspaceRoot extends WorkspaceContainer {
    /**
     * The document this container is in.
     *
     * @official
     */
    doc: Document;

    /**
     * The window this container is in.
     *
     * @official
     */
    win: Window;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getWorkspaceRootConstructor} from `obsidian-typings/implementations`.
     *
     * @param workspace - The workspace.
     * @param direction - The direction.
     * @param id - The id.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor4__?(workspace: Workspace, direction: string, id?: string): this;
  }
}
