import type { getFileManagerConstructor } from '../implementations/constructors/augmentations/getFileManagerConstructor.d.ts';
import type { LinkUpdate } from '../internals/link-update/LinkUpdate.d.ts';
import type { LinkUpdatesHandler } from '../internals/link-update/LinkUpdatesHandler.d.ts';
import type { NoteParts } from '../internals/NoteParts.d.ts';
import type { PromisedQueue } from '../internals/PromisedQueue.d.ts';
import type { SystemTrashFailure } from '../internals/SystemTrashFailure.d.ts';
import type { TagRename } from '../internals/tag-rename/TagRename.d.ts';
import type { TagRenameResult } from '../internals/tag-rename/TagRenameResult.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Manage the creation, deletion and renaming of files from the UI.
   *
   * @since 0.9.7
   */
  interface FileManager {
    /**
     * Reference to the {@link obsidian#App}.
     *
     * @unofficial
     */
    app: App;

    /**
     * Keeps two files from getting the same free path.
     *
     * @unofficial
     */
    availablePathQueue: PromisedQueue;

    /**
     * Mapping of file extensions to functions that determine the parent folder for new files.
     *
     * @unofficial
     */
    fileParentCreatorByType: Record<string, (path: string) => TFolder>;

    /**
     * Currently in-progress link update operations, or `null` if none.
     *
     * @unofficial
     */
    inProgressUpdates: LinkUpdatesHandler[] | null;

    /**
     * The notice reporting failed moves to the system trash, or `null` before the first failure.
     *
     * @unofficial
     */
    systemTrashFailure: null | SystemTrashFailure;

    /**
     * Runs tag renames one after another.
     *
     * @unofficial
     */
    tagRenameQueue: PromisedQueue;

    /**
     * Queue for processing link update operations sequentially.
     *
     * @unofficial
     */
    updateQueue: PromisedQueue;

    /**
     * Reference to the {@link obsidian#Vault}.
     *
     * @unofficial
     */
    vault: Vault;

    /**
     * Check whether a file with the given extension can be created.
     *
     * @param extension - The file extension to check.
     * @returns Whether a file with the given extension can be created.
     * To get the constructor instance, use {@link getFileManagerConstructor} from `obsidian-typings/implementations`.
     * @unofficial
     */
    canCreateFileWithExt(extension: string): boolean;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getFileManagerConstructor} from `obsidian-typings/implementations`.
     *
     * @param app - The app.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(app: App): this;

    /**
     * Creates a new Markdown file in specified location and opens it in a new view.
     *
     * @param path - Path to the file to create (missing folders will be created).
     * @param location - Where to open the view containing the new file.
     * @returns A promise that resolves when the file is created and opened.
     * @unofficial
     */
    createAndOpenMarkdownFile(path: string, location: PaneType): Promise<void>;

    /**
     * Create a file, and its folder when that is missing.
     *
     * @param path - The path.
     * @param contents - The content.
     * @returns A promise with the file.
     * @unofficial
     */
    createFileAtPath(path: string, contents?: string): Promise<TFile>;

    /**
     * Create a new file in the vault at specified location.
     *
     * @param location - Location to create the file in, defaults to root.
     * @param filename - Name of the file to create, defaults to 'Untitled' (incremented if file already exists).
     * @param extension - Extension of the file to create, defaults to 'md'.
     * @param contents - Contents of the file to create, defaults to empty string.
     * @returns A promise that resolves to the newly created file.
     * @unofficial
     */
    createNewFile(location?: TFolder, filename?: string, extension?: string, contents?: string): Promise<TFile>;

    /**
     * Creates a new untitled folder in the vault at specified location.
     *
     * @param location - Location to create the folder in, defaults to root.
     * @returns A promise that resolves to the newly created folder.
     * @unofficial
     */
    createNewFolder(location: TFolder): Promise<TFolder>;

    /**
     * Creates a new Markdown file in the vault at specified location.
     *
     * @param location - Location to create the file in.
     * @param filename - Name of the file to create.
     * @param contents - Contents of the file to create.
     * @returns A promise that resolves to the new file.
     * @unofficial
     */
    createNewMarkdownFile(location: TFolder, filename: string, contents: string): Promise<TFile>;

    /**
     * Creates a new Markdown file based on linktext and path.
     *
     * @param filename - Name of the file to create.
     * @param path - Path to where the file should be created.
     * @returns A promise that resolves to the newly created Markdown file.
     * @unofficial
     */
    createNewMarkdownFileFromLinktext(filename: string, path: string): Promise<TFile>;

    /**
     * Creates a Markdown note with the default location, name and template.
     * A name with another file extension, such as `Board.canvas`, creates an empty file of that type.
     * Use {@link Vault.create} to create a note with your own content.
     *
     * @param options - The options for the new note.
     * @returns A promise that resolves to the newly created file.
     * @example
     * ```ts
     * const file = await app.fileManager.createNewNote({ name: 'foo' });
     * ```
     * @official
     * @since 1.16.0
     */
    createNewNote(options?: NewNoteOptions): Promise<TFile>;

    /**
     * Delete a frontmatter property from every note that uses it.
     *
     * @param property - The property key to delete.
     * @returns A promise that resolves when the property has been deleted everywhere.
     * @unofficial
     */
    deleteProperty(property: string): Promise<void>;

    /**
     * Download attachments for note.
     *
     * @param file - The file to download attachments for.
     * @returns A promise that resolves when the attachments are downloaded.
     * @unofficial
     */
    downloadAttachmentsForNote(file: TFile): Promise<void>;

    /**
     * Copy a file next to itself, and open the copy in a new tab to rename it. Prompts for the name when no view opens the extension.
     *
     * @param file - The file.
     * @returns A promise that resolves when the copy is open or renamed.
     * @unofficial
     */
    duplicateFile(file: TFile): Promise<void>;

    /**
     * Forget a new note.
     *
     * @param path - The path of the note.
     * @unofficial
     */
    forgetNewNote(path: string): void;

    /**
     * Generate a Markdown link based on the user's preferences.
     *
     * @param file - the file to link to.
     * @param sourcePath - The path of the file where the link will be inserted, used to generate relative paths.
     * @param subpath - A subpath, starting with `#`, used for linking to headings or blocks.
     * @param alias - The display text if it's to be different than the file name. Pass empty string to use file name.
     * @returns A markdown link.
     * @example
     * ```ts
     * const file = vault.getFileByPath('foo/bar.md');
     * if (file) {
     *     fileManager.generateMarkdownLink(file, 'baz/qux.md', '#heading', 'Display text') // [[bar#heading|Display text]], depending on the user's link settings
     * }
     * ```
     * @official
     * @since 0.12.0
     */
    generateMarkdownLink(file: TFile, sourcePath: string, subpath?: string, alias?: string): string;

    /**
     * Generate a link to a file that does not exist, in the link format of the vault.
     *
     * @param path - The path of the link.
     * @param subpath - The subpath, such as `#heading`, or an empty string.
     * @returns The link.
     * @unofficial
     */
    generateUnresolvedLink(path: string, subpath: string): string;

    /**
     * Always returns an empty array.
     *
     * @returns An empty array.
     * @unofficial
     */
    getAllLinkResolutions(): [];

    /**
     * Resolves a unique path for the attachment file being saved.
     * Ensures that the parent directory exists and dedupes the
     * filename if the destination filename already exists.
     *
     * @param filename Name of the attachment being saved.
     * @param sourcePath The path to the note associated with this attachment, defaults to the workspace's active file.
     * @returns A promise that resolves to the full path for where the attachment should be saved, according to the user's settings.
     * @example
     * ```ts
     * console.log(await app.fileManager.getAvailablePathForAttachment('image.png'));
     * ```
     * @official
     * @since 1.5.7
     */
    getAvailablePathForAttachment(filename: string, sourcePath?: string): Promise<string>;

    /**
     * Get the notes that have a tag or one nested in it.
     *
     * @param tag - The tag.
     * @returns The notes.
     * @unofficial
     */
    getFilesWithTag(tag: string): TFile[];

    /**
     * Gets the folder that new markdown files should be saved to, based on the current settings.
     *
     * @param path - The path of the current opened/focused file, used when the user wants new files to be created in the same folder as the current file.
     * @returns The folder that new markdown files should be saved to.
     * @unofficial
     */
    getMarkdownNewFileParent(path: string): TFolder;

    /**
     * Gets the folder that new files should be saved to, given the user's preferences.
     *
     * @param sourcePath - The path to the current open/focused file,
     * used when the user wants new files to be created 'in the same folder'.
     * Use an empty string if there is no active file.
     * @param newFilePath - The path to the file that will be newly created,
     * used to infer what settings to use based on the path's extension.
     * @returns The folder that new files should be saved to.
     * @example
     * ```ts
     * console.log(app.fileManager.getNewFileParent('foo/bar.md', 'baz/qux.md'));
     * ```
     * @official
     * @since 1.1.13
     */
    getNewFileParent(sourcePath: string, newFilePath?: string): TFolder;

    /**
     * Get the paths of the last new notes.
     *
     * @returns The paths, the newest last.
     * @unofficial
     */
    getNewNotePaths(): string[];

    /**
     * Gets an existing folder by case-insensitive path, creating it (and any missing parents) if absent.
     *
     * @param path - The folder path.
     * @returns A promise that resolves to the existing or newly created folder.
     * @unofficial
     */
    getOrCreateFolder(path: string): Promise<TFolder>;

    /**
     * Gets the `trashOption` setting that deletion actually uses: `system` falls back to `local`
     * where {@link obsidian#Platform} cannot use the system trash.
     *
     * @returns Where deleted files go.
     * @unofficial
     */
    getTrashOption(): 'local' | 'none' | 'system';

    /**
     * Insert text into a file, or into one heading's section of it.
     *
     * @param file - The file to insert into.
     * @param text - The text to insert, whole or split into its content and its properties. The properties are merged into those of the file, unless a heading is given.
     * @param position - Where to insert the text. Defaults to `'append'`.
     * @param heading - The heading whose section receives the text. Throws when the note has no such heading.
     * @param spacing - What separates the inserted text from the existing text: nothing, a line break, or (`'auto'`, the default) a blank line unless one is already there.
     * @returns A promise that resolves when the text is inserted.
     * @unofficial
     */
    insertIntoFile(file: TFile, text: NoteParts | string, position?: 'append' | 'prepend', heading?: string, spacing?: 'auto' | 'inline' | 'newline'): Promise<void>;

    /**
     * Check whether a new note has not been edited.
     *
     * @param path - The path of the note.
     * @param data - The content of the note.
     * @returns Whether it has not.
     * @unofficial
     */
    isUntouchedNewNote(path: string, data: string): boolean;

    /**
     * Load a template.
     *
     * @param path - The path, with or without the extension.
     * @returns A promise with the template, or with `null` when there is none.
     * @unofficial
     */
    loadTemplate(path: string): Promise<null | string>;

    /**
     * Shows a notice offering to undo a bulk file modification, reverting each file to its captured state.
     *
     * @param records - The pre-modification state of each affected file.
     * @param duration - How long the notice is shown, in milliseconds. Defaults to 30000.
     * @unofficial
     */
    notifyForBulkUndo(records: BulkUndoRecord[], duration?: number): void;

    /**
     * Atomically read, modify, and save the frontmatter of a note.
     * The frontmatter is passed in as a JS object, and should be mutated directly to achieve the desired result.
     *
     * Remember to handle errors thrown by this method.
     *
     * @param file - the file to be modified. Must be a Markdown file.
     * @param fn - a callback function which mutates the frontmatter object synchronously.
     * @param options - write options.
     * @returns A promise that resolves when the frontmatter is processed and saved.
     * @throws YAMLParseError if the YAML parsing fails.
     * @throws any errors that your callback function throws.
     * @example
     * ```ts
     * await app.fileManager.processFrontMatter(file, (frontmatter) => {
     *     frontmatter['key1'] = value;
     *     delete frontmatter['key2'];
     * });
     * ```
     * @official
     * @since 1.4.4
     */
    processFrontMatter(file: TFile, fn: (frontmatter: unknown) => void, options?: DataWriteOptions): Promise<void>;

    /**
     * Prompt the user to confirm they want to delete the specified file or folder.
     *
     * @param file - the file or folder to delete.
     * @returns A promise that resolves to `true` if the file was deleted.
     * @example
     * ```ts
     * const file = app.vault.getFileByPath('foo/bar.md');
     * await app.fileManager.promptForDeletion(file);
     * ```
     * @official
     * @since 0.15.0
     */
    promptForDeletion(file: TAbstractFile): Promise<boolean>;

    /**
     * Prompt the user to delete a file.
     *
     * @param file - The file to delete.
     * @returns A promise that resolves when the deletion prompt is handled.
     * @unofficial
     */
    promptForFileDeletion(file: TFile): Promise<void>;

    /**
     * Prompt the user to rename a file.
     *
     * @param file - The file to rename.
     * @returns A promise that resolves when the rename prompt is handled.
     * @unofficial
     */
    promptForFileRename(file: TFile): Promise<void>;

    /**
     * Prompt the user to delete a folder.
     *
     * @param folder - The folder to delete.
     * @returns A promise that resolves when the deletion prompt is handled.
     * @unofficial
     */
    promptForFolderDeletion(folder: TFolder): Promise<void>;

    /**
     * Prompt the user to download an image.
     *
     * @param urls - The URLs of the images to download.
     * @returns A promise that resolves to a mapping of URL to file, or `null`/`undefined`.
     * @unofficial
     */
    promptForImageDownload(urls: string[]): Promise<null | Record<string, TFile> | undefined>;

    /**
     * Register an extension to be the parent for a specific file type.
     *
     * @param extension - The file extension.
     * @param location - The folder to use as parent.
     * @unofficial
     */
    registerFileParentCreator(extension: string, location: TFolder): void;

    /**
     * Remember a new note.
     *
     * @param path - The path of the note.
     * @unofficial
     */
    rememberNewNote(path: string): void;

    /**
     * Rename or move a file or folder safely, and update all links to it depending on the user's preferences.
     *
     * @param file - the file or folder to rename.
     * @param newPath - the new path for the file or folder.
     * @returns A promise that resolves when the file or folder is renamed.
     * @example
     * ```ts
     * const file = vault.getFileByPath('foo/bar.md');
     * if (file) {
     *     await fileManager.renameFile(file, 'baz/qux.md');
     * }
     * ```
     * @official
     * @since 0.11.0
     */
    renameFile(file: TAbstractFile, newPath: string): Promise<void>;

    /**
     * Rename's a property for all notes currently that have the old key.
     *
     * @param oldKey - The old property key.
     * @param newKey - The new property key.
     * @returns A promise that resolves when the property is renamed across all notes.
     * @remark The current property type is maintained.
     * @remark Is case sensitive, despite Obsidian *typically* ignoring case for property names.
     * @unofficial
     */
    renameProperty(oldKey: string, newKey: string): Promise<void>;

    /**
     * Rename a tag, and the tags nested in it, in all notes.
     *
     * @param from - The old tag.
     * @param to - The new tag.
     * @param onProgress - Called after each note.
     * @returns A promise with the result.
     * @unofficial
     */
    renameTag(from: string, to: string, onProgress?: (done: number, total: number) => void): Promise<TagRenameResult>;

    /**
     * Rename a tag in one note.
     *
     * @param file - The note.
     * @param rename - The rename.
     * @returns A promise with whether the note changed.
     * @unofficial
     */
    renameTagInFile(file: TFile, rename: TagRename): Promise<boolean>;

    /**
     * Run async link update.
     *
     * @param linkUpdatesHandler - The link updates handler.
     * @returns A promise that resolves when the link update is complete.
     * @unofficial
     */
    runAsyncLinkUpdate(linkUpdatesHandler: LinkUpdatesHandler): Promise<void>;

    /**
     * Save an attachment in the attachment folder.
     *
     * @param name - The name.
     * @param extension - The extension.
     * @param data - The content.
     * @param sourceFile - The note the attachment belongs to.
     * @returns A promise with the file.
     * @unofficial
     */
    saveAttachment(name: string, extension: string, data: ArrayBuffer, sourceFile?: null | TFile): Promise<TFile>;

    /**
     * Shows a notice that a file could not be moved to the system trash, with a button to the Files and links settings.
     * While that notice is still shown, a further failure updates it with the failure count instead.
     *
     * @param file - The file that failed to move.
     * @unofficial
     */
    showSystemTrashFailed(file: TAbstractFile): void;

    /**
     * Store text file backup.
     *
     * @param path - The path of the file to back up.
     * @param data - The file content to store.
     * @unofficial
     */
    storeTextFileBackup(path: string, data: string): void;

    /**
     * Remove a file or a folder from the vault according to the user's preferred 'trash'
     * options (either moving the file to .trash/ or the OS trash bin).
     *
     * @param file - the file or folder to trash.
     * @returns A promise that resolves to `true` if the file or folder was removed.
     * @example
     * ```ts
     * const file = vault.getFileByPath('foo/bar.md');
     * if (file) {
     *     await fileManager.trashFile(file);
     * }
     * ```
     * @official
     * @since 1.6.6
     */
    trashFile(file: TAbstractFile): Promise<boolean>;

    /**
     * Unregister extension as root input directory for file type.
     *
     * @param extension - The file extension to unregister.
     * @unofficial
     */
    unregisterFileCreator(extension: string): void;

    /**
     * Update all links.
     *
     * @param links - The link updates to apply.
     * @returns A promise that resolves when all links are updated.
     * @unofficial
     */
    updateAllLinks(links: LinkUpdate[]): Promise<void>;
  }
}
