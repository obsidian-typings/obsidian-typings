import type { getMetadataCacheConstructor } from '../implementations/constructors/augmentations/getMetadataCacheConstructor.d.ts';
import type { CustomArrayDict } from '../internals/collections/CustomArrayDict.d.ts';
import type { ItemQueue } from '../internals/collections/ItemQueue.d.ts';
import type { FileCacheEntry } from '../internals/FileCacheEntry.d.ts';
import type { LinkChangeUpdate } from '../internals/link-update/LinkChangeUpdate.d.ts';
import type { LinkUpdaters } from '../internals/link-update/LinkUpdaters.d.ts';
import type { LinkSuggestion } from '../internals/LinkSuggestion.d.ts';
import type { MetadataCacheBlockCache } from '../internals/metadata-cache-block-cache/MetadataCacheBlockCache.d.ts';
import type { MetadataCacheFileCacheRecord } from '../internals/metadata-cache-records/MetadataCacheFileCacheRecord.d.ts';
import type { MetadataCacheMetadataCacheRecord } from '../internals/metadata-cache-records/MetadataCacheMetadataCacheRecord.d.ts';
import type { MetadataCacheWorkerMessage } from '../internals/MetadataCacheWorkerMessage.d.ts';
import type { PromisedQueue } from '../internals/PromisedQueue.d.ts';
import type { PropertyInfo } from '../internals/PropertyInfo.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Provides access to the cached metadata of the files in the vault.
   *
   * Linktext is any internal link that is composed of a path and a subpath, such as 'My note#Heading'
   * Linkpath (or path) is the path part of a linktext
   * Subpath is the heading/block ID part of a linktext.
   */
  interface MetadataCache extends Events {
    /**
     * Reference to the {@link obsidian#App}.
     *
     * @unofficial
     */
    app: App;

    /**
     * Per-file cache of the blocks offered as block-link suggestions.
     *
     * @unofficial
     */
    blockCache: MetadataCacheBlockCache;

    /**
     * IndexedDB database
     *
     * @remarks `null` until the cache database opens during preload, and for the whole session if it fails to open.
     * @unofficial
     */
    db: IDBDatabase | null;

    /**
     * Debounced callback that fires when the metadata cache finishes processing.
     *
     * @unofficial
     */
    didFinish: Debouncer<[], void>;

    /**
     * File contents cache
     *
     * @unofficial
     */
    fileCache: MetadataCacheFileCacheRecord;

    /**
     * Whether the cache is fully loaded
     *
     * @unofficial
     */
    initialized: boolean;

    /**
     * Amount of tasks currently in progress
     *
     * @unofficial
     */
    inProgressTaskCount: number;

    /**
     * Queue of files pending link resolution.
     *
     * @unofficial
     */
    linkResolverQueue: ItemQueue<null | TFile> | null;

    /**
     * Registered link updater strategies for different file types.
     *
     * @unofficial
     */
    linkUpdaters: LinkUpdaters;

    /**
     * File hash to metadata cache entry mapping
     *
     * @unofficial
     */
    metadataCache: MetadataCacheMetadataCacheRecord;

    /**
     * Callbacks to execute on cache clean
     *
     * @unofficial
     */
    onCleanCacheCallbacks: (() => void)[];

    /**
     * Promise that resolves when the preload is complete, or `null` if not started.
     *
     * @unofficial
     */
    preloadPromise: null | Promise<void>;

    /**
     * Contains all resolved links. This object maps each source file's path to an object of destination file paths with the link count.
     * Source and destination paths are all vault absolute paths that comes from {@link obsidian#TFile.path} and can be used with {@link obsidian#Vault.getAbstractFileByPath}.
     *
     * @official
     */
    resolvedLinks: Record<string, Record<string, number>>;

    /**
     * Mapping of filename to collection of files that share the same name
     *
     * @unofficial
     */
    uniqueFileLookup: CustomArrayDict<TFile>;

    /**
     * Contains all unresolved links. This object maps each source file to an object of unknown destinations with count.
     * Source paths are all vault absolute paths, similar to {@link obsidian#MetadataCache.resolvedLinks | resolvedLinks}.
     *
     * @official
     */
    unresolvedLinks: Record<string, Record<string, number>>;

    /**
     * Cache of paths checked against user ignore filters.
     *
     * @unofficial
     */
    userIgnoreFilterCache: Record<string, boolean>;

    /**
     * Compiled regular expressions for user-defined ignore filters.
     *
     * @unofficial
     */
    userIgnoreFilters: null | RegExp[];

    /**
     * Raw string representation of user-defined ignore filters.
     *
     * @unofficial
     */
    userIgnoreFiltersString: string;

    /**
     * Reference to the {@link obsidian#Vault}.
     *
     * @unofficial
     */
    vault: Vault;

    /**
     * Web Worker used for parsing metadata in the background.
     *
     * @unofficial
     */
    worker: Worker;

    /**
     * Resolve function for the current worker promise, or `null` if idle.
     *
     * @unofficial
     */
    workerResolve: ((value: CachedMetadata | PromiseLike<CachedMetadata>) => void) | null;

    /**
     * Queue for processing metadata computation tasks sequentially.
     *
     * @unofficial
     */
    workQueue: PromisedQueue;

    /**
     * Called by preload() which is in turn called by initialize()
     *
     * @unofficial
     */
    _preload(): Promise<void>;

    /**
     * Check whether a file can contain links.
     *
     * @param file - The file.
     * @returns Whether it can.
     * @unofficial
     */
    canContainLinks(file: TFile): boolean;

    /**
     * Execute onCleanCache callbacks if cache is clean.
     *
     * @unofficial
     */
    checkCleanCache(): void;

    /**
     * Clear all caches to `null` values
     *
     * @unofficial
     */
    cleanupDeletedCache(): void;

    /**
     * Clear all metadata caches and reset state.
     *
     * @returns A promise that resolves when all caches are cleared.
     * To get the constructor instance, use {@link getMetadataCacheConstructor} from `obsidian-typings/implementations`.
     * @unofficial
     */
    clear(): Promise<void>;

    /**
     * Called by initialize()
     *
     * @param file - The file to compute metadata for.
     * @returns A promise that resolves when the metadata is computed.
     * @unofficial
     */
    computeFileMetadataAsync(file: TFile): Promise<void>;

    /**
     * Compute metadata from raw file content asynchronously.
     *
     * @param arrayBuffer - The raw file content.
     * @returns A promise that resolves to the computed metadata, or `undefined`.
     * @unofficial
     */
    computeMetadataAsync(arrayBuffer: ArrayBuffer): Promise<CachedMetadata | undefined>;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getMetadataCacheConstructor} from `obsidian-typings/implementations`.
     *
     * @param app - The app.
     * @param vault - The vault.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor2__?(app: App, vault: Vault): this;

    /**
     * Remove all entries that contain deleted path
     *
     * @param path - The path to remove entries for.
     * @unofficial
     */
    deletePath(path: string): void;

    /**
     * Generates a linktext for a file.
     *
     * If file name is unique, use the filename.
     * If not unique, use full path.
     *
     * @param file - The file to generate a linktext for.
     * @param sourcePath - The path of the file where the link will be inserted, used to generate relative paths.
     * @param omitMdExtension - Whether to omit the `.md` extension from the linktext.
     * @returns The linktext for the file.
     * @example
     * ```ts
     * const file = app.vault.getFileByPath('foo/bar.md');
     * console.log(app.metadataCache.fileToLinktext(file, 'baz/qux.md')); // 'bar' or 'foo/bar' depending on whether the file name is unique
     * ```
     * @official
     */
    fileToLinktext(file: TFile, sourcePath: string, omitMdExtension?: boolean): string;

    /**
     * Get all property infos of the vault.
     *
     * @returns A record of property name to property info.
     * @unofficial
     */
    getAllPropertyInfos(): Record<string, PropertyInfo>;

    /**
     * Get all backlink information for a file.
     *
     * @param file - The file to get backlinks for.
     * @returns The backlinks for the file.
     * @unofficial
     */
    getBacklinksForFile(file: TFile): CustomArrayDict<Reference>;

    /**
     * Get the cached metadata for a path.
     *
     * @param path - The path to get the cached metadata for.
     * @returns The cached metadata for the path or `null` if the metadata for the path is not cached.
     * @example
     * ```ts
     * const cache = app.metadataCache.getCache('foo/bar.md');
     * ```
     * @official
     * @since 0.14.5
     */
    getCache(path: string): CachedMetadata | null;

    /**
     * Get paths of all files cached in the vault.
     *
     * @returns The paths of all cached files.
     * @unofficial
     */
    getCachedFiles(): string[];

    /**
     * Get the cached metadata for a file.
     *
     * @param file - The file to get the cached metadata for.
     * @returns The cached metadata for the file or `null` if the metadata for the file is not cached.
     * @example
     * ```ts
     * const file = app.vault.getFileByPath('foo/bar.md');
     * const cache = app.metadataCache.getFileCache(file);
     * ```
     * @official
     * @since 0.9.21
     */
    getFileCache(file: TFile): CachedMetadata | null;

    /**
     * Get an entry from the file cache.
     *
     * @param path - The path to get the file info for.
     * @returns The file cache entry or `undefined`.
     * @unofficial
     */
    getFileInfo(path: string): FileCacheEntry | undefined;

    /**
     * Get the best match for a linkpath.
     *
     * @param linkpath - The linkpath to get the best match for.
     * @param sourcePath - The path of the file containing the link, used to resolve relative links.
     * @returns The best match for the linkpath or `null` if the linkpath is not found.
     * @example
     * ```ts
     * console.log(metadataCache.getFirstLinkpathDest('foo/bar', 'baz/qux.md')); // `TFile` with path: 'baz/foo/bar.md' or 'some/other/path/foo/bar.md'
     * ```
     * @official
     * @since 0.12.5
     */
    getFirstLinkpathDest(linkpath: string, sourcePath: string): null | TFile;

    /**
     * Get property values for frontmatter property key.
     *
     * @param key - The frontmatter property key.
     * @returns The property values for the key.
     * @unofficial
     */
    getFrontmatterPropertyValuesForKey(key: string): string[];

    /**
     * Get destination of link path.
     *
     * @param origin - The origin path.
     * @param path - The link path.
     * @returns The matching destination files.
     * @unofficial
     */
    getLinkpathDest(origin: string, path: string): TFile[];

    /**
     * Get all links within the vault per file.
     *
     * @returns A record of file path to references.
     * @unofficial
     */
    getLinks(): Record<string, Reference[]>;

    /**
     * Get all links (resolved or unresolved) in the vault.
     *
     * If the note has multiple aliases, it will be returned multiple times for each alias.
     *
     * @returns The link suggestions.
     * @unofficial
     */
    getLinkSuggestions(): LinkSuggestion[];

    /**
     * Get all tags within the vault and their usage count.
     *
     * @returns A record of tag to usage count.
     * @unofficial
     */
    getTags(): Record<string, number>;

    /**
     * Initialize Database connection and load up caches
     *
     * @returns A promise that resolves when initialization is complete.
     * @unofficial
     */
    initialize(): Promise<void>;

    /**
     * Check whether there are no cache tasks in progress
     *
     * @returns Whether the cache is clean.
     * @unofficial
     */
    isCacheClean(): boolean;

    /**
     * Check whether file can support metadata (by checking extension support)
     *
     * @param file - The file to check.
     * @returns Whether the file is supported.
     * @unofficial
     */
    isSupportedFile(file: TFile): boolean;

    /**
     * Check whether a link is unresolved.
     *
     * @param linkpath - The link path to check.
     * @param sourcePath - The source path from which the link originates.
     * @returns Whether the link is unresolved.
     * @unofficial
     */
    isUnresolved(linkpath: string, sourcePath: string): boolean;

    /**
     * Check whether string is part of the user ignore filters
     *
     * @param path - The path to check.
     * @returns Whether the path is ignored.
     * @unofficial
     */
    isUserIgnored(path: string): boolean;

    /**
     * Iterate over all link references in the vault with callback.
     *
     * The callback is invoked with the path of the file the reference was found in and the reference
     * itself. Returning `true` from it stops the iteration.
     *
     * @param callback - The callback to execute for each reference.
     * @unofficial
     */
    iterateAllRefs(callback: (path: string, reference: Reference) => boolean | void): void;

    /**
     * Visits cached metadata for non-ignored files; callback return values do not stop iteration.
     *
     * @param callback - The callback receiving each path and its available metadata.
     * @unofficial
     */
    iterateFileCache(callback: (path: string, cache: CachedMetadata) => unknown): void;

    /**
     * Iterate over all references for a specific file.
     *
     * The callback is invoked with each reference found in the file, frontmatter links first, so the
     * reference is not necessarily a {@link obsidian#ReferenceCache} and may carry no position.
     * Returning `true` from it stops the iteration.
     *
     * @param file - The file to iterate references for.
     * @param callback - The callback to execute for each reference.
     * @unofficial
     */
    iterateRefsForFile(file: TFile, callback: (reference: Reference) => boolean | void): void;

    /**
     * Process the link resolver queue to resolve file links.
     *
     * @unofficial
     */
    linkResolver(): void;

    /**
     * Called when a file has been indexed, and its (updated) cache is now available.
     *
     * Note: This is not called when a file is renamed for performance reasons.
     * You must hook the {@link Vault.on | Vault.on(name: 'rename')} event for those.
     *
     * @param name - Should be `'changed'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.metadataCache.on('changed', (file, data, cache) => {
     *     console.log(file, data, cache);
     * });
     * ```
     *
     * Note: This is not called when a file is renamed for performance reasons.
     * You must hook the {@link obsidian#Vault.on | Vault.on(name: 'rename')} event for those.
     * @official
     */
    on(
      name: 'changed',
      callback: (file: TFile, data: string, cache: CachedMetadata) => unknown,
      ctx?: unknown
    ): EventRef;

    /**
     * Called when a file has been deleted. A best-effort previous version of the cached metadata is presented,
     * but it could be `null` in case the file was not successfully cached previously.
     *
     * @param name - Should be `'deleted'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.metadataCache.on('deleted', (file, prevCache) => {
     *     console.log(file, prevCache);
     * });
     * ```
     * @official
     */
    on(
      name: 'deleted',
      callback: (file: TFile, prevCache: CachedMetadata | null) => unknown,
      ctx?: unknown
    ): EventRef;

    /**
     * Called whenever the metadatacache has finished updating.
     *
     * @returns The event reference.
     * @unofficial
     */
    on(name: 'finished', callback: () => void): EventRef;

    /**
     * Called whenever the metadatacache is fully loaded in.
     *
     * @remark 'finished' is also emitted when the cache is initialized.
     * @returns The event reference.
     * @unofficial
     */
    on(name: 'initialized', callback: () => void): EventRef;

    /**
     * Called when a file has been resolved for {@link obsidian#MetadataCache.resolvedLinks | resolvedLinks} and {@link obsidian#MetadataCache.unresolvedLinks | unresolvedLinks}.
     * This happens sometimes after a file has been indexed.
     *
     * @param name - Should be `'resolve'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.metadataCache.on('resolve', (file) => {
     *     console.log(file);
     * });
     * ```
     * @official
     */
    on(name: 'resolve', callback: (file: TFile) => unknown, ctx?: unknown): EventRef;

    /**
     * Called when all files have been resolved. This will be fired each time files get modified after the initial load.
     *
     * @param name - Should be `'resolved'`.
     * @param callback - The callback function.
     * @param ctx - The context passed as `this` to the `callback` function.
     * @returns The event reference.
     * @example
     * ```ts
     * app.metadataCache.on('resolved', () => {
     *     console.log('All files have been resolved');
     * });
     * ```
     * @official
     */
    on(name: 'resolved', callback: () => unknown, ctx?: unknown): EventRef;

    /**
     * Execute onCleanCache callbacks if cache is clean
     *
     * @param onCleanCacheCallback - The callback to execute when the cache is clean.
     * @unofficial
     * @unofficial
     */
    onCleanCache(onCleanCacheCallback: () => void): void;

    /**
     * Handle a configuration change event.
     *
     * @param configKey - The configuration key that changed.
     * @unofficial
     */
    onConfigChanged(configKey: string): void;

    /**
     * On creation of the cache: update metadata cache
     *
     * @param file - The created file.
     * @unofficial
     */
    onCreate(file: TAbstractFile): void;

    /**
     * On deletion of the cache: update metadata cache
     *
     * @param file - The deleted file.
     * @unofficial
     */
    onDelete(file: TAbstractFile): void;

    /**
     * Handle a message received from the metadata parsing worker.
     *
     * @param message - The worker message.
     * @unofficial
     */
    onReceiveMessageFromWorker(message: MetadataCacheWorkerMessage): void;

    /**
     * On rename of the cache: update metadata cache
     *
     * @param file - The renamed file.
     * @param oldPath - The previous path of the file.
     * @unofficial
     */
    onRename(file: TAbstractFile, oldPath: string): void;

    /**
     * Preload the metadata cache from the database.
     *
     * @unofficial
     */
    preload(): Promise<void>;

    /**
     * Queue a file for link resolution.
     *
     * @param file - The file to queue for link resolution, or `null`.
     * @unofficial
     */
    queueFileForLinkResolution(file: null | TFile): void;

    /**
     * Check editor for unresolved links and mark these as unresolved
     *
     * @param path - The file path to resolve links for.
     * @unofficial
     */
    resolveLinks(path: string): void;

    /**
     * Update file cache entry and sync to indexedDB
     *
     * @param path - The file path.
     * @param entry - The file cache entry to save.
     * @unofficial
     */
    saveFileCache(path: string, entry: FileCacheEntry): void;

    /**
     * Update metadata cache entry and sync to indexedDB
     *
     * @param hash - The file hash.
     * @param entry - The metadata cache entry to save.
     * @unofficial
     */
    saveMetaCache(hash: string, entry: CachedMetadata): void;

    /**
     * Show a notice that the cache is being rebuilt
     *
     * @unofficial
     */
    showIndexingNotice(): void;

    /**
     * Writes a file cache entry to the `file` store of the cache database, or deletes the key when `value` is `null`.
     *
     * @remarks Unset until the cache database opens during preload, and for the whole session if it fails to open.
     * @param storeName - The object store.
     * @param key - The file path.
     * @param value - The entry to write, or `null` to delete the key.
     * @returns The written key, or `undefined` after a delete.
     * @unofficial
     */
    transactionSave?(storeName: 'file', key: string, value: FileCacheEntry | null): Promise<IDBValidKey | undefined>;

    /**
     * Writes a metadata cache entry to the `metadata` store of the cache database, or deletes the key when `value` is `null`.
     *
     * @remarks Unset until the cache database opens during preload, and for the whole session if it fails to open.
     * @param storeName - The object store.
     * @param key - The file hash.
     * @param value - The entry to write, or `null` to delete the key.
     * @returns The written key, or `undefined` after a delete.
     * @unofficial
     */
    transactionSave?(storeName: 'metadata', key: string, value: CachedMetadata | null): Promise<IDBValidKey | undefined>;

    /**
     * Applies queued internal-link updates to the affected files.
     *
     * @param updates - Dictionary of file path to the link updates to apply to that file.
     * @returns A promise that resolves when all updates have been applied.
     * @unofficial
     */
    updateInternalLinks(updates: CustomArrayDict<LinkChangeUpdate>): Promise<void>;

    /**
     * Re-queue for link resolution every file that links to any of the changed names.
     *
     * Called on file create, delete, and rename. Each entry is a name, not a full path:
     * resolved links are matched by comparing the basename of each resolved target path
     * against the entries, and unresolved links are matched by comparing the basename of
     * each unresolved link (also trying the entry with a trailing `.md` removed). Every
     * matching file is queued via {@link MetadataCache.queueFileForLinkResolution}.
     *
     * @param fileNames - The changed names (basenames, e.g. `note.md` or `image.png`).
     * @unofficial
     */
    updateRelatedLinks(fileNames: string[]): void;

    /**
     * Update user ignore filters from settings
     *
     * @unofficial
     */
    updateUserIgnoreFilters(): void;

    /**
     * Bind actions to listeners on vault
     *
     * @unofficial
     */
    watchVaultChanges(): void;

    /**
     * Send message to worker to update metadata cache
     *
     * @param arrayBuffer - The raw file content to process.
     * @returns A promise that resolves to the computed metadata.
     * @unofficial
     */
    work(arrayBuffer: ArrayBuffer): Promise<CachedMetadata>;
  }
}
