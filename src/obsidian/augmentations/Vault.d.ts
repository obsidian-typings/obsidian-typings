import type { TAbstractFile } from 'obsidian';

import type { getVaultConstructor } from '../implementations/constructors/augmentations/getVaultConstructor.d.ts';
import type { AppVaultAppearanceConfig } from '../internals/app-vault-config/AppVaultAppearanceConfig.d.ts';
import type { AppVaultConfig } from '../internals/app-vault-config/AppVaultConfig.d.ts';
import type { AppVaultConfigKey } from '../internals/AppVaultConfigKey.d.ts';
import type { ExternalFileManager } from '../internals/external-files/ExternalFileManager.d.ts';
import type { FileSystemWatchHandler } from '../internals/FileSystemWatchHandler.d.ts';
import type { PromiseQueue } from '../internals/PromiseQueue.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Work with files and folders stored inside a vault.
   *
   * @see {@link https://docs.obsidian.md/Plugins/Vault}.
   * @since 0.9.7
   */
  interface Vault extends Events {
    /**
     * The low-level adapter for working with the files directly.
     *
     * @official
     * @since 0.9.7
     */
    adapter: DataAdapter;

    /**
     * Max size of the cache in bytes
     *
     * @unofficial
     */
    cacheLimit: number;

    /**
     * Object containing all config settings for the vault (editor, appearance, ... settings).
     *
     * @remark Prefer usage of `app.vault.getConfig(key)` to get settings, config does not contain settings that were not changed from their default value.
     * @unofficial
     */
    config: AppVaultConfig;

    /**
     * Gets the path to the config folder.
     * This value is typically `.obsidian` but it could be different.
     *
     * @official
     * @since 0.11.1
     */
    configDir: string;

    /**
     * The queue that runs the reads and writes of the config files one at a time.
     *
     * @unofficial
     */
    configQueue: PromiseQueue;

    /**
     * Manager for files outside the vault.
     *
     * @unofficial
     */
    externalFileManager: ExternalFileManager;

    /**
     * Mapping of path to Obsidian folder or file structure
     *
     * @unofficial
     */
    fileMap: Record<string, TAbstractFile>;

    /**
     * Listener for all events on the vault
     *
     * @unofficial
     */
    onChange: FileSystemWatchHandler;

    /**
     * Debounced reload of the vault config (500 ms, resetting on every call).
     * Waits in {@link Vault.configQueue}, reads `app.json` and `appearance.json`, merges them into `config`
     * (`app` over `appearance`) and triggers `config-changed` for every key added, changed or removed.
     * Leaves out the keys in {@link Vault.unsavedConfig}, and those of a file that could not be read.
     * Use `reloadConfig.run()` to reload at once and await it.
     *
     * @unofficial
     */
    reloadConfig: Debouncer<[], Promise<void>>;

    /**
     * Debounced function for saving config.
     *
     * @unofficial
     */
    requestSaveConfig: Debouncer<[], Promise<void>>;

    /**
     * The same {@link obsidian#TFolder} object as `.fileMap["/"]`
     *
     * @unofficial
     */
    root: TFolder;

    /**
     * The keys of the config that are not saved yet. {@link Vault.reloadConfig} does not overwrite them.
     *
     * @unofficial
     */
    unsavedConfig: Set<string>;

    /**
     * Add file as child/parent to respective folders
     *
     * @param file - The file to add.
     * @unofficial
     */
    addChild(file: TAbstractFile): void;

    /**
     * Add text to the end of a plaintext file inside the vault.
     *
     * @param file - The file.
     * @param data - The text to append.
     * @param options - Write options.
     * @returns The promise that resolves when the text is appended.
     * To get the constructor instance, use {@link getVaultConstructor} from `obsidian-typings/implementations`.
     * @official
     * @since 0.13.0
     */
    append(file: TFile, data: string, options?: DataWriteOptions): Promise<void>;

    /**
     * Add data to the end of a binary file inside the vault.
     *
     * @param file - The file.
     * @param data - The data to append.
     * @param options - Write options.
     * @returns A promise that resolves when the data is appended.
     * @example
     * ```ts
     * const file = app.vault.getFileByPath('foo/bar.bin');
     * if (file) {
     *   await app.vault.appendBinary(file, new Uint8Array([1, 2, 3]).buffer);
     * }
     * ```
     * @official
     * @since 1.12.3
     */
    appendBinary(file: TFile, data: ArrayBuffer, options?: DataWriteOptions): Promise<void>;

    /**
     * Read the content of a plaintext file stored inside the vault.
     * Use this if you only want to display the content to the user.
     * If you want to modify the file content afterward use {@link Vault.read}
     *
     * @param file - The file to read.
     * @returns The promise that resolves to the cached file content.
     * @official
     * @since 0.9.7
     */
    cachedRead(file: TFile): Promise<string>;

    /**
     * Check whether new file path is available
     *
     * @param file - The file to check.
     * @param newPath - The new path to check.
     * @returns Whether the new path is available.
     * @unofficial
     */
    checkForDuplicate(file: TAbstractFile, newPath: string): boolean;

    /**
     * Check whether path has valid formatting (no dots/spaces at end, ...)
     *
     * @param path - The path to check.
     * @returns Whether the path has valid formatting.
     * @unofficial
     */
    checkPath(path: string): boolean;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getVaultConstructor} from `obsidian-typings/implementations`.
     *
     * @param adapter - The adapter.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor2__?(adapter: DataAdapter): this;

    /**
     * Create a copy of a file or folder.
     *
     * @param file - The file or folder.
     * @param newPath - {@link obsidian#Vault} absolute path for the new copy.
     * @returns The promise that resolves to the new copy.
     * @official
     * @since 1.8.7
     */
    copy<T extends TAbstractFile>(file: T, newPath: string): Promise<T>;

    /**
     * Create a new plaintext file inside the vault.
     *
     * @param path - {@link obsidian#Vault} absolute path for the new file, with extension.
     * @param data - Text content for the new file.
     * @param options - Write options.
     * @returns The promise that resolves to the new file.
     * @throws Error if file already exists.
     * @example
     * ```ts
     * await vault.create('foo.md', 'bar');
     * ```
     * @official
     * @since 0.9.7
     */
    create(path: string, data: string, options?: DataWriteOptions): Promise<TFile>;

    /**
     * Create a new binary file inside the vault.
     *
     * @param path - {@link obsidian#Vault} absolute path for the new file, with extension.
     * @param data - The binary content.
     * @param options - Write options.
     * @returns The promise that resolves to the new file.
     * @throws Error if file already exists.
     * @example
     * ```ts
     * await vault.createBinary('foo.png', new Uint8Array([1, 2, 3]).buffer);
     * ```
     * @official
     * @since 0.9.7
     */
    createBinary(path: string, data: ArrayBuffer, options?: DataWriteOptions): Promise<TFile>;

    /**
     * Create a new folder inside the vault.
     *
     * @param path - {@link obsidian#Vault} absolute path for the new folder.
     * @throws Error if folder already exists.
     * @returns The promise that resolves to the new folder.
     * @example
     * ```ts
     * await vault.createFolder('foo');
     * ```
     * @official
     * @since 1.4.0
     */
    createFolder(path: string): Promise<TFolder>;

    /**
     * Deletes the file completely.
     *
     * @param file - The file or folder to be deleted.
     * @param force - Should attempt to delete folder even if it has hidden children.
     * @returns The promise that resolves when the file is deleted.
     * @official
     * @since 0.9.7
     */
    delete(file: TAbstractFile, force?: boolean): Promise<void>;

    /**
     * Remove a vault config file
     *
     * @param configFile - The config file to delete.
     * @returns A promise that resolves when the config file is deleted.
     * @unofficial
     */
    deleteConfigJson(configFile: string): Promise<void>;

    /**
     * Check whether a path exists in the vault.
     *
     * @param path - The path to check.
     * @param isCaseSensitive - Whether the check should be case sensitive.
     * @returns Whether the path exists.
     * @unofficial
     */
    exists(path: string, isCaseSensitive?: boolean): Promise<boolean>;

    /**
     * Generate and register files from an async generator.
     *
     * @param e - The async generator that yields files.
     * @param t - Whether to trigger create events for the files.
     * @returns A promise that resolves when all files are generated and registered.
     * @unofficial
     */
    generateFiles(e: AsyncGenerator<TFile>, t: boolean): Promise<void>;

    /**
     * Get a file or folder inside the vault at the given path. To check if the return type is
     * a file, use `instanceof TFile`. To check if it is a folder, use `instanceof TFolder`.
     *
     * @param path - vault absolute path to the folder or file, with extension, case sensitive.
     * @returns The file or folder, or `null` if it's not found.
     * @example
     * ```ts
     * console.log(vault.getAbstractFileByPath('existent-file.md')); // TFile
     * console.log(vault.getAbstractFileByPath('existent-folder')); // TFolder
     * console.log(vault.getAbstractFileByPath('non-existent-file.md')); // null
     * console.log(vault.getAbstractFileByPath('non-existent-folder')); // null
     * ```
     * @official
     * @since 0.11.11
     */
    getAbstractFileByPath(path: string): null | TAbstractFile;

    /**
     * Get an abstract file by path, insensitive to case.
     *
     * @param path - The path to the file or folder.
     * @returns The abstract file, or `null` if not found.
     * @unofficial
     */
    getAbstractFileByPathInsensitive(path: string): null | TAbstractFile;

    /**
     * Get all folders in the vault.
     *
     * @param includeRoot - Should the root folder (`/`) be returned.
     * @returns All folders in the vault.
     * @official
     * @since 1.6.6
     */
    getAllFolders(includeRoot?: boolean): TFolder[];

    /**
     * Get all files and folders in the vault.
     *
     * @returns All files and folders in the vault.
     * @official
     * @since 0.9.7
     */
    getAllLoadedFiles(): TAbstractFile[];

    /**
     * Get path for file that does not conflict with other existing files
     *
     * @param path - The desired path.
     * @param extension - The file extension.
     * @returns An available path that does not conflict with existing files.
     * @unofficial
     */
    getAvailablePath(path: string, extension: string): string;

    /**
     * Get path for attachment that does not conflict with other existing files
     *
     * @param filename - The desired filename.
     * @param extension - The file extension.
     * @param file - The file associated with the attachment, or `null`.
     * @returns An available path for the attachment.
     * @unofficial
     */
    getAvailablePathForAttachments(filename: string, extension: string, file: null | TFile): Promise<string>;

    /**
     * Get value from config by key.
     *
     * @typeParam Key - The config key.
     * @param key - Key of config value.
     * @returns The config value.
     * @remark Default value will be selected if config value was not manually changed.
     * @unofficial
     */
    getConfig<Key extends keyof AppVaultConfig>(key: Key): AppVaultConfig[Key];

    /**
     * Get value from config by key.
     *
     * @param $string Key of config value.
     * @returns The config value.
     * @remark Default value will be selected if config value was not manually changed.
     * @unofficial
     */
    getConfig($string: AppVaultConfigKey): unknown;

    /**
     * Get path to config file (relative to vault root).
     *
     * @param configFile - The config file name.
     * @returns The path to the config file.
     * @unofficial
     */
    getConfigFile(configFile: string): string;

    /**
     * Get direct parent of file.
     *
     * @param file File to get parent of.
     * @returns The direct parent folder, or `null` if none.
     * @unofficial
     */
    getDirectParent(file: TAbstractFile): null | TFolder;

    /**
     * Get a file inside the vault at the given path.
     *
     * @param path - The path to the file.
     * @returns The file or `null` if it does not exist.
     * @example
     * ```ts
     * console.log(vault.getFileByPath('existent-file.md')); // TFile
     * console.log(vault.getFileByPath('non-existent-file.md')); // null
     * ```
     * @official
     * @since 1.5.7
     */
    getFileByPath(path: string): null | TFile;

    /**
     * Get all files in the vault.
     *
     * @returns All files in the vault.
     * @official
     * @since 0.9.7
     */
    getFiles(): TFile[];

    /**
     * Get a folder inside the vault at the given path.
     *
     * @param path - The path to the folder.
     * @returns The folder or `null` if it does not exist.
     * @example
     * ```ts
     * console.log(vault.getFolderByPath('existent-folder')); // TFolder
     * console.log(vault.getFolderByPath('non-existent-folder')); // null
     * ```
     * @official
     * @since 1.5.7
     */
    getFolderByPath(path: string): null | TFolder;

    /**
     * Get all Markdown files in the vault.
     *
     * @returns All Markdown files in the vault.
     * @official
     * @since 0.9.7
     */
    getMarkdownFiles(): TFile[];

    /**
     * Gets the name of the vault.
     *
     * @returns The name of the vault.
     * @official
     * @since 0.9.7
     */
    getName(): string;

    /**
     * Returns a URI for the browser engine to use, for example to embed an image.
     *
     * @param file - The file to get the resource path for.
     * @returns The resource path for the file.
     * @official
     * @since 0.9.7
     */
    getResourcePath(file: TFile): string;

    /**
     * Get the root folder of the current vault.
     *
     * @returns The root folder of the current vault.
     * @official
     * @since 0.9.7
     */
    getRoot(): TFolder;

    /**
     * Check whether files map cache is empty
     *
     * @returns Whether the files map cache is empty.
     * @unofficial
     */
    isEmpty(): boolean;

    /**
     * Iterate over the files and read them
     *
     * @param files - The files to iterate over.
     * @param cachedRead - Whether to use cached reads.
     * @unofficial
     */
    iterateFiles(files: TFile[], cachedRead: boolean): void;

    /**
     * Load vault adapter
     *
     * @returns A promise that resolves when the vault adapter is loaded.
     * @unofficial
     */
    load(): Promise<void>;

    /**
     * Modify the contents of a plaintext file.
     *
     * @param file - The file.
     * @param data - The new file content.
     * @param options - Write options.
     * @returns The promise that resolves when the file is modified.
     * @official
     * @since 0.9.7
     */
    modify(file: TFile, data: string, options?: DataWriteOptions): Promise<void>;

    /**
     * Modify the contents of a binary file.
     *
     * @param file - The file.
     * @param data - The new file content.
     * @param options - Write options.
     * @returns The promise that resolves when the file is modified.
     * @official
     * @since 0.9.7
     */
    modifyBinary(file: TFile, data: ArrayBuffer, options?: DataWriteOptions): Promise<void>;

    /**
     * Called whenever any of Obsidian's settings are changed.
     *
     * @param name - Should be `'config-changed'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @remark Does *not* trigger when a particular plugin's settings are changed, for that, you could monkey-patch the `saveSettings` method of a plugin instance.
     * @unofficial
     * @since 0.9.7
     */
    on(name: 'config-changed', callback: (configKey: string) => void, ctx?: unknown): EventRef;

    /**
     * Called when a file is created.
     * This is also called when the vault is first loaded for each existing file
     * If you do not wish to receive create events on vault load, register your event handler inside {@link Workspace.onLayoutReady}.
     *
     * @param name - Should be `'create'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.vault.on('create', (file) => {
     *     console.log(file);
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    on(name: 'create', callback: (file: TAbstractFile) => unknown, ctx?: unknown): EventRef;

    /**
     * Called when a file is deleted.
     *
     * @param name - Should be `'delete'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.vault.on('delete', (file) => {
     *     console.log(file);
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    on(name: 'delete', callback: (file: TAbstractFile) => unknown, ctx?: unknown): EventRef;

    /**
     * Called when a file is modified.
     *
     * @param name - Should be `'modify'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.vault.on('modify', (file) => {
     *     console.log(file);
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    on(name: 'modify', callback: (file: TAbstractFile) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggered whenever a file gets loaded internally
     *
     * @param name - Should be `'raw'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @unofficial
     */
    on(name: 'raw', callback: (path: string) => void, ctx?: unknown): EventRef;

    /**
     * Called when a file is renamed.
     *
     * @param name - Should be `'rename'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.vault.on('rename', (file, oldPath) => {
     *     console.log(file, oldPath);
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    on(name: 'rename', callback: (file: TAbstractFile, oldPath: string) => unknown, ctx?: unknown): EventRef;

    /**
     * Triggered when the desktop adapter cannot list a path for lack of permission (`EACCES` or `EPERM`).
     *
     * @param name - Should be `'unreadable'`.
     * @param callback - The callback function, called with the unreadable path.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @unofficial
     */
    on(name: 'unreadable', callback: (path: string) => void, ctx?: unknown): EventRef;

    /**
     * Atomically read, modify, and save the contents of a note.
     *
     * @param file - The file to be read and modified.
     * @param fn - A callback function which returns the new content of the note synchronously.
     * @param options - Write options.
     * @returns The promise that resolves to the text value of the note that was written.
     * @example
     * ```ts
     * await app.vault.process(file, (data) => {
     *     return data.replace('foo', 'bar');
     * });
     * ```
     * @official
     * @since 1.1.0
     */
    process(file: TFile, fn: (data: string) => string, options?: DataWriteOptions): Promise<string>;

    /**
     * Read a plaintext file that is stored inside the vault, directly from disk.
     * Use this if you intend to modify the file content afterwards.
     * Use {@link Vault.cachedRead} otherwise for better performance.
     *
     * @param file - The file to read.
     * @returns The promise that resolves to the file content.
     * @official
     * @since 0.9.7
     */
    read(file: TFile): Promise<string>;

    /**
     * Read the content of a binary file stored inside the vault.
     *
     * @param file - The file to read.
     * @returns The promise that resolves to the binary file content.
     * @official
     * @since 0.9.7
     */
    readBinary(file: TFile): Promise<ArrayBuffer>;

    /**
     * Read the `appearance.json` config file from the vault and parse it as JSON.
     *
     * @param config - `'appearance'`.
     * @returns The appearance settings changed from their defaults, `null` if the file does not exist, or `undefined`
     * if it could not be read or parsed.
     * @unofficial
     */
    readConfigJson(config: 'appearance'): Promise<AppVaultAppearanceConfig | null | undefined>;

    /**
     * Read a config file from the vault and parse it as JSON.
     *
     * @param config Name of config file.
     * @returns The parsed JSON object, or `null` if not found.
     * @unofficial
     */
    readConfigJson(config: string): Promise<null | object>;

    /**
     * Read a config file (full path) from the vault and parse it as JSON.
     *
     * @param path Full path to config file.
     * @returns The parsed JSON object, or `null` if not found.
     * @unofficial
     */
    readJson(path: string): Promise<null | object>;

    /**
     * Read a plugin config file (full path relative to vault root) from the vault and parse it as JSON.
     *
     * @param path Full path to plugin config file.
     * @returns The parsed JSON object, or `null` if not found.
     * @unofficial
     */
    readPluginData(path: string): Promise<null | object>;

    /**
     * Read a file from the vault as a string.
     *
     * @param path Path to file.
     * @returns A promise that resolves to the file content.
     * @unofficial
     */
    readRaw(path: string): Promise<string>;

    /**
     * Remove file as child/parent from respective folders.
     *
     * @param file File to remove.
     * @unofficial
     */
    removeChild(file: TAbstractFile): void;

    /**
     * Rename or move a file. To ensure links are automatically renamed,
     * use {@link FileManager.renameFile} instead.
     *
     * This method only moves the file: links pointing to it are left as they were, so they break.
     * {@link FileManager.renameFile} moves it the same way and then updates the links,
     * asking the user first when the "Automatically update internal links" setting is off.
     *
     * @param file - The file or folder.
     * @param newPath - {@link obsidian#Vault} absolute path to move file to.
     * @returns The promise that resolves when the file is renamed.
     * @official
     * @since 0.9.11
     */
    rename(file: TAbstractFile, newPath: string): Promise<void>;

    /**
     * Get the file by absolute path.
     *
     * @param path Path to file.
     * @returns The abstract file, or `null` if not found.
     * @unofficial
     */
    resolveFilePath(path: string): null | TAbstractFile;

    /**
     * Get the file by Obsidian URL
     *
     * @param url - The Obsidian URL.
     * @returns The abstract file, or `null` if not found.
     * @unofficial
     */
    resolveFileUrl(url: string): null | TAbstractFile;

    /**
     * Save app and appearance configs to disk
     *
     * @returns A promise that resolves when the configs are saved.
     * @unofficial
     */
    saveConfig(): Promise<void>;

    /**
     * Set value of config by key.
     *
     * @typeParam Key - The config key.
     * @param key - Key of config value.
     * @param value - Value to set; `undefined` removes the key, so it reads back as its default.
     * @unofficial
     */
    setConfig<Key extends keyof AppVaultConfig>(key: Key, value: AppVaultConfig[Key]): void;

    /**
     * Set value of config by key.
     *
     * @param key Key of config value.
     * @param value Value to set.
     * @unofficial
     */
    setConfig(key: AppVaultConfigKey, value: unknown): void;

    /**
     * Set where the config files are stored (relative to vault root).
     *
     * @param configDir Path to config files.
     * @unofficial
     */
    setConfigDir(configDir: string): void;

    /**
     * Set file cache limit
     *
     * @param limit - The cache limit in bytes.
     * @unofficial
     */
    setFileCacheLimit(limit: number): void;

    /**
     * Load all config files into memory
     *
     * @returns A promise that resolves when all config files are loaded.
     * @unofficial
     */
    setupConfig(): Promise<void>;

    /**
     * Tries to move to system trash. If that isn't successful/allowed, use local trash.
     *
     * @param file - The file or folder to be trashed.
     * @param system - Set to `false` to use local trash by default.
     * @returns The promise that resolves when the file is trashed.
     * @official
     * @since 0.9.7
     */
    trash(file: TAbstractFile, system: boolean): Promise<void>;

    /**
     * Write a config file to disk.
     *
     * @param config Name of config file.
     * @param data Data to write.
     * @param pretty Whether to insert tabs or spaces.
     * @returns A promise that resolves to whether the config file was written. A write error is not thrown.
     * @unofficial
     */
    writeConfigJson(config: string, data: object, pretty?: boolean): Promise<boolean>;

    /**
     * Write a config file (full path) to disk.
     *
     * @param path Full path to config file.
     * @param data Data to write.
     * @param pretty Whether to insert tabs or spaces.
     * @returns A promise that resolves to whether the file was written. A write error is not thrown.
     * @unofficial
     */
    writeJson(path: string, data: object, pretty?: boolean): Promise<boolean>;

    /**
     * Write a plugin config file (path relative to vault root) to disk.
     *
     * @param path - Path relative to vault root.
     * @param data - Data to write.
     * @param pretty - Whether to insert tabs or spaces.
     * @returns A promise that resolves when the plugin data is written.
     * @unofficial
     */
    writePluginData(path: string, data: object, pretty?: boolean): Promise<void>;
  }

  namespace Vault {
    /**
     * Recursively iterate over a folder and all files and folders inside it.
     *
     * @param root - The folder to start from.
     * @param cb - Called for each file and folder, including `root`.
     *
     * @example
     * ```ts
     * Vault.recurseChildren(vault.getRoot(), (file) => {
     *     console.log(file);
     * });
     * ```
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link recurseChildren} instead.
     * @since 0.9.7
     */
    function recurseChildren__(root: TFolder, cb: (file: TAbstractFile) => unknown): void;
  }
}
