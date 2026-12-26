import type { Stats } from 'node:fs';

import * as fs from 'node:fs';
import * as fsPromises from 'node:fs/promises';
import * as path from 'node:path';

import type { getFileSystemAdapterConstructor } from '../implementations/constructors/augmentations/getFileSystemAdapterConstructor.d.ts';
import type { Btime } from '../internals/Btime.d.ts';
import type { DataAdapterWatchersRecord } from '../internals/data-adapter-records/DataAdapterWatchersRecord.d.ts';
import type { DataAdapterEx } from '../internals/DataAdapterEx.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Implementation of the vault adapter for desktop.
   *
   * `app.vault.adapter` returns an instance of {@link obsidian#FileSystemAdapter} on desktop devices.
   */
  interface FileSystemAdapter extends DataAdapterEx {
    /**
     * Handler for retrieving and setting birth time (creation time) of files.
     *
     * @unofficial
     */
    btime: Btime;

    /**
     * Reference to node fs module.
     *
     * @unofficial
     */
    fs: typeof fs;

    /**
     * Reference to node fs:promises module.
     *
     * @unofficial
     */
    fsPromises: typeof fsPromises;

    /**
     * Kill last action.
     *
     * @unofficial
     */
    killLastAction: ((e: Error) => void) | null;

    /**
     * Reference to node path module.
     *
     * @unofficial
     */
    path: typeof path;

    /**
     * The URL prefix used to build resource paths (e.g. `'file:///'`).
     *
     * @unofficial
     */
    resourcePathPrefix: string;

    /**
     * Paths the last full listing could not read for lack of permission (`EACCES` or `EPERM`).
     * Sync pauses while one of them is not excluded from it.
     *
     * @unofficial
     */
    unreadablePaths: string[];

    /**
     * Reference to node URL module.
     *
     * @unofficial
     */
    url: typeof URL;

    /**
     * Record of active file system watchers by path.
     *
     * @unofficial
     */
    watchers: DataAdapterWatchersRecord;

    /**
     * Appends data to a file.
     *
     * @param normalizedPath - The path to append.
     * @param data - The data to append.
     * @param options - The options to append.
     * @returns A promise that resolves when the file is appended.
     * To get the constructor instance, use {@link getFileSystemAdapterConstructor} from `obsidian-typings/implementations`.
     * @example
     * ```ts
     * await app.vault.adapter.append('foo/bar.md', 'baz');
     * ```
     * @official
     */
    append(normalizedPath: string, data: string, options?: DataWriteOptions): Promise<void>;

    /**
     * Add data to the end of a binary file.
     *
     * @param normalizedPath - Path to file, use {@link normalizePath} to normalize beforehand.
     * @param data - The data to append.
     * @param options - (Optional) options
     * @returns A promise that resolves when the file is appended.
     * @example
     * ```ts
     * await app.vault.adapter.appendBinary('foo/bar.md', new Uint8Array([1, 2, 3]).buffer);
     * ```
     * @official
     * @since 1.12.3
     */
    appendBinary(normalizedPath: string, data: ArrayBuffer, options?: DataWriteOptions): Promise<void>;

    /**
     * Apply data write options to file.
     *
     * @param normalizedPath Path to file.
     * @param options Data write options.
     * @returns A promise that resolves when the write options are applied.
     * @unofficial
     */
    applyWriteOptions(normalizedPath: string, options: DataWriteOptions): Promise<void>;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getFileSystemAdapterConstructor} from `obsidian-typings/implementations`.
     *
     * @param basePath - The basePath.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(basePath: string): this;

    /**
     * Copies a file.
     *
     * @param normalizedPath - The path to copy.
     * @param normalizedNewPath - The new path.
     * @returns A promise that resolves when the file is copied.
     * @example
     * ```ts
     * await app.vault.adapter.copy('foo/bar.md', 'baz/qux.md');
     * ```
     * @official
     */
    copy(normalizedPath: string, normalizedNewPath: string): Promise<void>;

    /**
     * Copy a file or directory recursively.
     *
     * @param sourcePath - Source path.
     * @param destinationPath - Destination path.
     * @returns A promise that resolves when the copy is complete.
     * @unofficial
     */
    copyRecursive(sourcePath: string, destinationPath: string): Promise<void>;

    /**
     * Checks if a file exists.
     *
     * @param normalizedPath - The path to check.
     * @param sensitive - Whether to check case-sensitivity.
     * @returns A promise that resolves with whether the file exists.
     * @example
     * ```ts
     * console.log(await app.vault.adapter.exists('foo/bar.md'));
     * ```
     * @official
     */
    exists(normalizedPath: string, sensitive?: boolean): Promise<boolean>;

    /**
     * Exports text as a plain-text download.
     *
     * @param text - The text to export.
     * @param filename - The suggested file name.
     * @returns A promise that resolves after the download is started.
     * @unofficial
     */
    exportTextFile(text: string, filename: string): Promise<void>;

    /**
     * Find the first part of a path that is a symbolic link.
     *
     * @param normalizedPath - The path, relative to the vault.
     * @returns A promise that resolves to the path of the link, or to `null` if there is none or the path does not exist.
     * @unofficial
     */
    findLink(normalizedPath: string): Promise<null | string>;

    /**
     * Get the absolute path to the vault.
     *
     * @returns The absolute path to the vault.
     * @official
     */
    getBasePath(): string;

    /**
     * Returns the `file://` URL of a file.
     *
     * @param normalizedPath - The path to get the file path for.
     * @returns The file path.
     * @example
     * ```ts
     * console.log(adapter.getFilePath('foo/bar.md')); // file:///C:/Users/John/Documents/ObsidianVault/foo/bar.md
     * ```
     * @official
     * @since 0.14.3
     */
    getFilePath(normalizedPath: string): string;

    /**
     * Gets the absolute path of a file on disk.
     *
     * @param normalizedPath - The path to get the full path for.
     * @returns The full path for the file.
     * @example
     * ```ts
     * console.log(app.vault.adapter.getFullPath('foo/bar.md')) // C:\Users\John\Documents\ObsidianVault\foo\bar.md
     * ```
     * @official
     */
    getFullPath(normalizedPath: string): string;

    /**
     * Get the name of the vault.
     *
     * @returns The name of the vault.
     * @official
     */
    getName(): string;

    /**
     * Returns a URI for the browser engine to use, for example to embed an image.
     *
     * @param normalizedPath - The path to get the resource path for.
     * @returns A URI for the browser engine to use.
     * @example
     * ```ts
     * console.log(app.vault.adapter.getResourcePath('foo/bar.jpg'));
     * ```
     * @official
     */
    getResourcePath(normalizedPath: string): string;

    /**
     * Kill file system action due to timeout.
     *
     * @unofficial
     */
    kill(): void;

    /**
     * Lists all files and folders inside a folder.
     *
     * @param normalizedPath - The path to list.
     * @returns A promise that resolves with the listed files.
     * @example
     * ```ts
     * console.log(await app.vault.adapter.list('foo'));
     * ```
     * @official
     */
    list(normalizedPath: string): Promise<ListedFiles>;

    /**
     * Generates `this.files` from the file system.
     *
     * @returns A promise that resolves when the file listing is generated.
     * @unofficial
     */
    listAll(): Promise<void>;

    /**
     * Helper function for `listRecursive` reads children of directory.
     *
     * @param normalizedPath Path to directory.
     * @param child File entry.
     * @returns A promise that resolves when the child is listed.
     * @unofficial
     */
    listRecursiveChild(normalizedPath: string, child: string): Promise<void>;

    /**
     * Create a new directory, including any missing parent directories.
     *
     * @param normalizedPath - The path to create the directory.
     * @returns A promise that resolves when the directory is created.
     * @example
     * ```ts
     * await app.vault.adapter.mkdir('foo');
     * ```
     * @official
     */
    mkdir(normalizedPath: string): Promise<void>;

    /**
     * Atomically read, modify, and save the contents of a plaintext file.
     *
     * @param normalizedPath - The path to process.
     * @param fn - The function to process the file.
     * @param options - The options to process the file.
     * @returns A promise that resolves with the processed file.
     * @example
     * ```ts
     * await app.vault.adapter.process('foo/bar.md', (data) => {
     *     return data.replace('foo', 'bar');
     * });
     * ```
     * @official
     */
    process(normalizedPath: string, fn: (data: string) => string, options?: DataWriteOptions): Promise<string>;

    /**
     * Reads a file.
     *
     * @param normalizedPath - The path to read.
     * @returns A promise that resolves with the file content.
     * @example
     * ```ts
     * console.log(await app.vault.adapter.read('foo/bar.md'));
     * ```
     * @official
     */
    read(normalizedPath: string): Promise<string>;

    /**
     * Reads a file as a binary buffer.
     *
     * @param normalizedPath - The path to read.
     * @returns A promise that resolves with the file content.
     * @example
     * ```ts
     * console.log(await app.vault.adapter.readBinary('foo/bar.jpg'));
     * ```
     * @official
     */
    readBinary(normalizedPath: string): Promise<ArrayBuffer>;

    /**
     * Reconcile file creation.
     *
     * @param normalizedPath - Path to file.
     * @param normalizedNewPath - Path to new file.
     * @param stats - Stats object.
     * @returns A promise that resolves when the file creation is reconciled.
     * @unofficial
     */
    reconcileFileCreation(normalizedPath: string, normalizedNewPath: string, stats: Stats): Promise<void>;

    /**
     * Reconcile an internal file change between old and new paths.
     *
     * @param normalizedPath - The original path.
     * @param normalizedNewPath - The new path.
     * @returns A promise that resolves when the internal file change is reconciled.
     * @unofficial
     */
    reconcileFileInternal(normalizedPath: string, normalizedNewPath: string): Promise<void>;

    /**
     * Removes a file.
     *
     * @param normalizedPath - The path to remove.
     * @returns A promise that resolves when the file is removed.
     * @example
     * ```ts
     * await app.vault.adapter.remove('foo/bar.md');
     * ```
     * @official
     */
    remove(normalizedPath: string): Promise<void>;

    /**
     * Renames a file.
     *
     * @param normalizedPath - The path to rename.
     * @param normalizedNewPath - The new path.
     * @returns A promise that resolves when the file is renamed.
     * @example
     * ```ts
     * await app.vault.adapter.rename('foo/bar.md', 'baz/qux.md');
     * ```
     * @official
     */
    rename(normalizedPath: string, normalizedNewPath: string): Promise<void>;

    /**
     * Deletes a directory.
     *
     * @param normalizedPath - The path to delete.
     * @param recursive - Whether to delete the directory recursively.
     * @returns A promise that resolves when the directory is deleted.
     * @example
     * ```ts
     * await app.vault.adapter.rmdir('foo', true);
     * ```
     * @official
     */
    rmdir(normalizedPath: string, recursive: boolean): Promise<void>;

    /**
     * Start watching a path for file system changes.
     *
     * @param normalizedPath - The path to watch.
     * @returns A promise that resolves when the watcher is started.
     * @unofficial
     */
    startWatchPath(normalizedPath: string): Promise<void>;

    /**
     * Retrieves file stats about a file.
     *
     * @param normalizedPath - The path to retrieve stats for.
     * @returns A promise that resolves with the stats.
     * @example
     * ```ts
     * console.log(await app.vault.adapter.stat('foo/bar.md'));
     * ```
     * @official
     * @since 0.12.2
     */
    stat(normalizedPath: string): Promise<null | Stat>;

    /**
     * Remove listener on specific path.
     *
     * @param normalizedPath - The path to stop watching.
     * @unofficial
     */
    stopWatchPath(normalizedPath: string): void;

    /**
     * Probes the file system for case-insensitivity by writing a temporary file, updating the adapter's case-sensitivity flag.
     *
     * @unofficial
     */
    testInsensitive(): void;

    /**
     * Debounced handler triggered when file system events occur.
     *
     * @returns The debounced handler.
     * @unofficial
     */
    thingsHappening(): Debouncer<[], void>;

    /**
     * Moves a file to the OS trash via IPC (desktop only).
     *
     * @param fullPath - The absolute file-system path to trash.
     * @returns Whether the file was successfully trashed.
     * @unofficial
     */
    trash(fullPath: string): boolean;

    /**
     * Move to local trash.
     * Files will be moved into the `.trash` folder at the root of the vault.
     *
     * @param normalizedPath - The path to delete.
     * @returns A promise that resolves when the file or directory is deleted.
     * @example
     * ```ts
     * await app.vault.adapter.trashLocal('foo/bar.md');
     * ```
     * @official
     */
    trashLocal(normalizedPath: string): Promise<void>;

    /**
     * Try moving to system trash.
     *
     * @param normalizedPath - path to file/folder, use {@link normalizePath} to normalize beforehand.
     * @returns Returns a promise that resolves to `true` if succeeded. This can fail due to system trash being disabled.
     * @example
     * ```ts
     * console.log(await app.vault.adapter.trashSystem('foo/bar.jpg'));
     * ```
     * @official
     */
    trashSystem(normalizedPath: string): Promise<boolean>;

    /**
     * Watch recursively for changes.
     *
     * @param normalizedPath - The path to watch recursively.
     * @returns A promise that resolves when the recursive watcher is started.
     * @unofficial
     */
    watchHiddenRecursive(normalizedPath: string): Promise<void>;

    /**
     * Writes a file.
     *
     * @param normalizedPath - The path to write.
     * @param data - The data to write.
     * @param options - The options to write.
     * @returns A promise that resolves when the file is written.
     * @example
     * ```ts
     * await app.vault.adapter.write('foo/bar.md', 'baz');
     * ```
     * @official
     */
    write(normalizedPath: string, data: string, options?: DataWriteOptions): Promise<void>;

    /**
     * Writes a file as a binary buffer.
     *
     * @param normalizedPath - The path to write.
     * @param data - The data to write.
     * @param options - The options to write.
     * @returns A promise that resolves when the file is written.
     * @example
     * ```ts
     * await app.vault.adapter.writeBinary('foo/bar.jpg', new Uint8Array([1, 2, 3]).buffer);
     * ```
     * @official
     */
    writeBinary(normalizedPath: string, data: ArrayBuffer, options?: DataWriteOptions): Promise<void>;
  }

  namespace FileSystemAdapter {
    /**
     * Checks synchronously whether a path exists, through Node's `fs`.
     *
     * @param path - The full path.
     * @returns Whether the path exists; `false` where Node's `fs` is not available.
     *
     * @unofficial
     */
    function existsSync(path: string): boolean;

    /**
     * Create a new directory, including any missing parent directories.
     *
     * @param path - The absolute path of the directory.
     * @returns A promise that resolves when the directory is created.
     *
     * @example
     * ```ts
     * await FileSystemAdapter.mkdir('C:\\Users\\John\\Documents\\ObsidianVault\\foo\\bar');
     * ```
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link mkdir} instead.
     */
    function mkdir__(path: string): Promise<void>;

    /**
     * Read a local file.
     *
     * @param path - The absolute path to read the file from.
     * @returns A promise that resolves with the file content.
     *
     * @example
     * ```ts
     * console.log(await FileSystemAdapter.readLocalFile('C:\\Users\\John\\Documents\\ObsidianVault\\foo\\bar.md'));
     * ```
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link readLocalFile} instead.
     */
    function readLocalFile__(path: string): Promise<ArrayBuffer>;
  }
}
