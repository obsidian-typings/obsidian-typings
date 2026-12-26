import type { ExtractConstructor } from '../../internals/constructors/ExtractConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A view that works with a file. If the view displays the file, then it should use EditableFileView (or a descendant of it).
   */
  interface FileView extends ItemView {
    /**
     * Whether the view may be run without an attached file..
     *
     * @official
     */
    allowNoFile: boolean;

    /**
     * The file loaded in this view, or `null` if no file is loaded.
     * It is already the new file when {@link FileView.onLoadFile} is called,
     * and still the old file when {@link FileView.onUnloadFile} is called.
     *
     * @official
     */
    file: null | TFile;

    /**
     * Whether the view should get replaced when following a link (`true` by default).
     *
     * @default `true`
     * @official
     */
    navigation: boolean;

    /**
     * Whether this file view can open a file with a specified extension.
     *
     * @param extension - The file extension, without the leading dot.
     * @returns Whether the file view can accept the extension.
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<FileView\>}.
     * @example
     * ```ts
     * console.log(fileView.canAcceptExtension('md'));
     * ```
     * @official
     * @since 0.9.7
     */
    canAcceptExtension(extension: string): boolean;

    /**
     * Constructor.
     *
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<FileView\>}.
     *
     * @param leaf - The workspace leaf to create the file view in.
     * @returns The file view instance.
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor2__?(leaf: WorkspaceLeaf): this;

    /**
     * Appends a breadcrumb and its separator to the title parent.
     *
     * @param text - The breadcrumb label.
     * @returns The breadcrumb element.
     * @unofficial
     */
    createBreadcrumb(text: string): HTMLSpanElement;

    /**
     * Get the display text for the file view.
     *
     * @returns The display text for the file view.
     * @official
     */
    getDisplayText(): string;

    /**
     * Get the state of the file view.
     *
     * @returns The state of the file view.
     * @official
     */
    getState(): Record<string, unknown>;

    /**
     * Loads the file with the onLoadFile function.
     *
     * @param file - The file to load.
     * @returns A promise that resolves when the file is loaded.
     * @unofficial
     */
    loadFile(file: TFile): Promise<unknown>;

    /**
     * Updates the view if it contains the deleted file.
     *
     * @param file - The file that was deleted.
     * @returns A promise that resolves when the view is updated.
     * @unofficial
     */
    onDelete(file: TFile): Promise<void>;

    /**
     * Called when the file view is loaded.
     *
     * @official
     */
    onload(): void;

    /**
     * Called when a file is loaded in this view.
     * The same view can load several files one after another, for example when the user follows a link.
     * {@link FileView.onUnloadFile} is called for the old file first.
     *
     * @param file - The file that is loaded.
     * @returns A promise that resolves when the file is loaded.
     * @example
     * ```ts
     * class MyFileView extends FileView {
     *     public override async onLoadFile(file: TFile): Promise<void> {
     *         await super.onLoadFile(file);
     *         console.log(file);
     *     }
     * }
     * ```
     * @official
     */
    onLoadFile(file: TFile): Promise<void>;

    /**
     * Called when the file is renamed.
     *
     * @param file - The file that is being renamed.
     * @returns A promise that resolves when the file is renamed.
     * @example
     * ```ts
     * class MyFileView extends {@link obsidian#FileView} {
     *     public override async onRename(file: {@link obsidian#TFile}): Promise<void> {
     *         await super.onRename(file);
     *         console.log(file);
     *     }
     * }
     * ```
     * @official
     */
    onRename(file: TFile): Promise<void>;

    /**
     * Called when the file is unloaded, before another file is loaded in this view or when the view is closed.
     *
     * @param file - The file that is unloaded.
     * @returns A promise that resolves when the file is unloaded.
     * @example
     * ```ts
     * class MyFileView extends {@link obsidian#FileView} {
     *     public override async onUnloadFile(file: {@link obsidian#TFile}): Promise<void> {
     *         await super.onUnloadFile(file);
     *         console.log(file);
     *     }
     * }
     * ```
     * @official
     */
    onUnloadFile(file: TFile): Promise<void>;

    /**
     * Receives sync state from another file view, opening the other view's file if it differs.
     *
     * @param view - The view to receive sync state from.
     * @unofficial
     */
    receiveSyncState(view: FileView): void;

    /**
     * Render the breadcrumb navigation for this file view.
     *
     * @unofficial
     */
    renderBreadcrumbs(): void;

    /**
     * Set the state of the file view.
     *
     * @param state - The state to set.
     * @param result - The result of the state.
     * @returns A promise that resolves when the state is set.
     * @example
     * ```ts
     * await fileView.setState({ foo: 'bar' }, { history: true });
     * ```
     * @official
     * @since 0.9.7
     */
    setState(state: unknown, result: ViewStateResult): Promise<void>;

    /**
     * Synchronize the view state with the sync plugin.
     *
     * @param e - Whether to enable sync state.
     * @returns A promise that resolves when the state is synchronized.
     * @unofficial
     */
    syncState(e: boolean): Promise<unknown>;
  }
}
