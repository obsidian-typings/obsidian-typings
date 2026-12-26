import type { getWorkspaceFloatingConstructor } from '../implementations/constructors/augmentations/getWorkspaceFloatingConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * The workspace item that contains all popout windows.
   *
   * @since 0.15.2
   */
  interface WorkspaceFloating extends WorkspaceParent {
    /**
     * The parent of this item.
     * This is always `null`, because it is a top-level item.
     *
     * @official
     * @since 0.15.2
     */
    parent: WorkspaceParent;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getWorkspaceFloatingConstructor} from `obsidian-typings/implementations`.
     *
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(): this;
  }
}
