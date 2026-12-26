import type { ExtractConstructor } from '../../internals/constructors/ExtractConstructor.d.ts';

export {};

declare module 'obsidian' {
  /**
   * This class implements a plaintext-based editable file view, which can be loaded and saved given an editor.
   *
   * Note that by default, this view only saves when it's closing. To implement auto-save, your editor should
   * call `this.requestSave()` when the content is changed.
   *
   * @since 0.10.12
   */
  interface TextFileView extends EditableFileView {
    /**
     * Debounced {@link TextFileView.save}, which {@link TextFileView.requestSave} runs.
     *
     * @unofficial
     */
    _pendingSave: Debouncer<[clear?: boolean], Promise<void>>;

    /**
     * In-memory data.
     *
     * @official
     * @since 0.10.12
     */
    data: string;

    /**
     * Whether current file is dirty (different from saved contents).
     *
     * @unofficial
     */
    dirty: boolean;

    /**
     * Whether editor should be rendered as plaintext.
     *
     * @unofficial
     */
    isPlaintext: boolean;

    /**
     * The data that was last saved.
     *
     * @unofficial
     */
    lastSavedData: null | string;

    /**
     * The write in progress, or `null` when the view is not saving; a save waits for it before starting another.
     *
     * @unofficial
     */
    savePromise: null | Promise<void>;

    /**
     * Whether the file is currently saving, i.e. whether {@link TextFileView.savePromise} is set.
     *
     * @unofficial
     */
    readonly saving: boolean;

    /**
     * Clear the editor. This is usually called when we're about to open a completely
     * different file, so it's best to clear any editor states like undo-redo history,
     * and any caches/indexes associated with the previous file contents.
     *
     * @official
     * @since 0.10.12
     * @deprecated - Added only for typing purposes. Use {@link clear} instead.
     */
    clear__?(): void;

    /**
     * Constructor.
     *
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<TextFileView\>}.
     *
     * @param leaf - The leaf to create the view in.
     * @returns The new instance.
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor2__?(leaf: WorkspaceLeaf): this;

    /**
     * Gets the data from the editor. This will be called to save the editor contents to the file.
     *
     * @returns The editor data as a string.
     * @official
     * @deprecated - Added only for typing purposes. Use {@link getViewData} instead.
     * @since 0.10.12
     */
    getViewData__?(): string;

    /**
     * Load a file into the editor, optionally clearing existing content.
     *
     * @param file - The file to load.
     * @param clear - Whether to clear the existing content before loading.
     * @returns A promise that resolves when the file is loaded.
     * @unofficial
     * @since 0.10.12
     */
    loadFileInternal(file: TFile, clear: boolean): Promise<unknown>;

    /**
     * Called when the file is loaded. Reads the file and passes its contents to {@link TextFileView.setViewData}.
     *
     * @param file - The file to load.
     * @returns The promise that resolves when the file is loaded.
     * @official
     * @since 0.10.12
     */
    onLoadFile(file: TFile): Promise<void>;

    /**
     * Is called when the vault has a 'modify' event. Reloads the file if the view is currently not saving the file and the modified file is the file in this view.
     *
     * @param file - The modified file.
     * @unofficial
     */
    onModify(file: TFile): void;

    /**
     * Called when the file is unloaded. Saves any unsaved changes first.
     *
     * @param file - The file to unload.
     * @returns The promise that resolves when the file is unloaded.
     * @official
     * @since 0.10.12
     */
    onUnloadFile(file: TFile): Promise<void>;

    /**
     * Request a save, debounced by 2 seconds.
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link requestSave} instead.
     * @since 0.10.12
     */
    requestSave__?(): void;

    /**
     * Save the file.
     *
     * @param clear - Whether to clear the view after saving.
     * @returns The promise that resolves when the file is saved.
     * @official
     * @since 0.10.12
     */
    save(clear?: boolean): Promise<void>;

    /**
     * If any changes(dirty = `true`) in the file forces the file to save.
     *
     * @unofficial
     */
    saveImmediately(): void;

    /**
     * Set the data to the editor. This is used to load the file contents.
     *
     * @param data - The new data.
     * @param clear - If clear is set, then it means we're opening a completely different file. In that case, you should call clear(), or implement a slightly more efficient clearing mechanism given the new data to be set.
     * @unofficial
     */
    setData(data: string, clear: boolean): void;

    /**
     * Set the data to the editor. This is used to load the file contents.
     *
     * If `clear` is set, then it means we're opening a completely different file.
     * In that case, you should call {@link TextFileView.clear}(), or implement a slightly more efficient
     * clearing mechanism given the new data to be set.
     *
     * @param data - The data to set.
     * @param clear - Whether a different file is being opened.
     * @official
     * @deprecated - Added only for typing purposes. Use {@link setViewData} instead.
     * @since 0.10.12
     */
    setViewData__?(data: string, clear: boolean): void;

    /**
     * Write the data to the file once the adapter is ready. On failure it restores {@link TextFileView.lastSavedData}, shows a notice and stores a backup of the unsaved text before rethrowing.
     *
     * @param file - The file to write.
     * @param data - The data to write.
     * @param previousData - The last saved data, restored if the write fails.
     * @returns A promise that resolves when the data is written.
     * @unofficial
     */
    writeData(file: TFile, data: string, previousData: null | string): Promise<void>;
  }
}
