export {};

declare module 'obsidian' {
  /**
   * Work directly with files and folders inside a vault.
   * If possible prefer using the {@link obsidian#Vault} API over this.
   */
  interface DataAdapter {
    /**
     * Add text to the end of a plaintext file.
     *
     * @param normalizedPath - path to file, use {@link obsidian#normalizePath} to normalize beforehand.
     * @param data - the text to append.
     * @param options - write options.
     * @returns A promise that resolves when the file is written.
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
     * @param normalizedPath - Path to file, use {@link obsidian#normalizePath} to normalize beforehand.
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
     * Create a copy of a file.
     * This will fail if there is already a file at `normalizedNewPath`.
     *
     * @param normalizedPath - path to file, use {@link obsidian#normalizePath} to normalize beforehand.
     * @param normalizedNewPath - path to file, use {@link obsidian#normalizePath} to normalize beforehand.
     * @returns A promise that resolves when the file is copied.
     * @example
     * ```ts
     * await app.vault.adapter.copy('foo/bar.jpg', 'baz/qux.jpg');
     * ```
     * @official
     */
    copy(normalizedPath: string, normalizedNewPath: string): Promise<void>;

    /**
     * Check if something exists at the given path. For a faster way to synchronously check
     * if a note or attachment is in the vault, use {@link Vault.getAbstractFileByPath}.
     *
     * @param normalizedPath - path to file/folder, use {@link obsidian#normalizePath} to normalize beforehand.
     * @param sensitive - Some file systems/operating systems are case-insensitive, set to `true` to force a case-sensitivity check.
     * @returns A promise that resolves to `true` if the file/folder exists, `false` otherwise.
     * @example
     * ```ts
     * const path = normalizePath(`${plugin.manifest.dir}/cache.json`);
     * if (await adapter.exists(path)) {
     *     const cache = JSON.parse(await adapter.read(path));
     * }
     * ```
     * @official
     */
    exists(normalizedPath: string, sensitive?: boolean): Promise<boolean>;

    /**
     * Gets the name of the vault.
     *
     * @returns The name of the vault.
     * @official
     */
    getName(): string;

    /**
     * Returns a URI for the browser engine to use, for example to embed an image.
     *
     * @param normalizedPath - path to file/folder, use {@link obsidian#normalizePath} to normalize beforehand.
     * @returns A URI for the browser engine to use.
     * @example
     * ```ts
     * createEl('img', { attr: { src: adapter.getResourcePath('foo/bar.jpg') } });
     * ```
     * @official
     */
    getResourcePath(normalizedPath: string): string;

    /**
     * Retrieve a list of all files and folders inside the given folder, non-recursive.
     *
     * @param normalizedPath - path to folder, use {@link obsidian#normalizePath} to normalize beforehand.
     * @returns A promise that resolves to the list of files and folders inside the given folder.
     * @example
     * ```ts
     * const { files, folders } = await adapter.list(`${vault.configDir}/snippets`);
     * ```
     * @official
     */
    list(normalizedPath: string): Promise<ListedFiles>;

    /**
     * Create a directory.
     *
     * @param normalizedPath - path to use for new folder, use {@link obsidian#normalizePath} to normalize beforehand.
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
     * @param normalizedPath - path to file/folder, use {@link obsidian#normalizePath} to normalize beforehand.
     * @param fn - a callback function which returns the new content of the file synchronously.
     * @param options - write options.
     * @returns A promise that resolves to the text value of the file that was written.
     * @example
     * ```ts
     * await app.vault.adapter.process('foo/bar.md', (data) => {
     *   return data.replace('foo', 'bar');
     * });
     * ```
     * @official
     */
    process(normalizedPath: string, fn: (data: string) => string, options?: DataWriteOptions): Promise<string>;

    /**
     * Read the contents of a file.
     *
     * @param normalizedPath - path to file, use {@link obsidian#normalizePath} to normalize beforehand.
     * @returns A promise that resolves to the contents of the file.
     * @example
     * ```ts
     * console.log(await app.vault.adapter.read('foo/bar.md'));
     * ```
     * @official
     */
    read(normalizedPath: string): Promise<string>;

    /**
     * Read the contents of a binary file.
     *
     * @param normalizedPath - path to file, use {@link obsidian#normalizePath} to normalize beforehand.
     * @returns A promise that resolves to the contents of the file.
     * @example
     * ```ts
     * console.log(await app.vault.adapter.readBinary('foo/bar.jpg'));
     * ```
     * @official
     */
    readBinary(normalizedPath: string): Promise<ArrayBuffer>;

    /**
     * Delete a file.
     *
     * @param normalizedPath - path to file, use {@link obsidian#normalizePath} to normalize beforehand.
     * @returns A promise that resolves when the file is deleted.
     * @example
     * ```ts
     * await app.vault.adapter.remove('foo/bar.jpg');
     * ```
     * @official
     */
    remove(normalizedPath: string): Promise<void>;

    /**
     * Rename a file or folder.
     *
     * @param normalizedPath - current path to file/folder, use {@link obsidian#normalizePath} to normalize beforehand.
     * @param normalizedNewPath - new path to file/folder, use {@link obsidian#normalizePath} to normalize beforehand.
     * @returns A promise that resolves when the file is renamed.
     * @example
     * ```ts
     * await app.vault.adapter.rename('foo/bar.jpg', 'baz/qux.jpg');
     * ```
     * @official
     */
    rename(normalizedPath: string, normalizedNewPath: string): Promise<void>;

    /**
     * Remove a directory.
     *
     * @param normalizedPath - path to folder, use {@link obsidian#normalizePath} to normalize beforehand.
     * @param recursive - If `true`, delete folders under this folder recursively, if `false` the folder needs to be empty.
     * @returns A promise that resolves when the directory is removed.
     * @example
     * ```ts
     * await app.vault.adapter.rmdir('foo', true);
     * ```
     * @official
     */
    rmdir(normalizedPath: string, recursive: boolean): Promise<void>;

    /**
     * Retrieve metadata about the given file/folder.
     *
     * @param normalizedPath - path to file/folder, use {@link obsidian#normalizePath} to normalize beforehand.
     * @returns A promise that resolves to the stats of the file/folder, or `null` if it does not exist.
     * @example
     * ```ts
     * const stat = await adapter.stat(path);
     * if (stat?.type === 'file') {
     *     console.log(stat.size, stat.mtime);
     * }
     * ```
     * @official
     * @since 0.12.2
     */
    stat(normalizedPath: string): Promise<null | Stat>;

    /**
     * Move to local trash.
     * Files will be moved into the `.trash` folder at the root of the vault.
     *
     * @param normalizedPath - path to file/folder, use {@link obsidian#normalizePath} to normalize beforehand.
     * @returns A promise that resolves when the file is moved to the local trash.
     * @example
     * ```ts
     * await app.vault.adapter.trashLocal('foo/bar.jpg');
     * ```
     * @official
     */
    trashLocal(normalizedPath: string): Promise<void>;

    /**
     * Try moving to system trash.
     *
     * @param normalizedPath - path to file/folder, use {@link obsidian#normalizePath} to normalize beforehand.
     * @returns Returns a promise that resolves to `true` if succeeded. This can fail due to system trash being disabled.
     * @example
     * ```ts
     * if (!(await adapter.trashSystem(path))) {
     *     await adapter.trashLocal(path);
     * }
     * ```
     * @official
     */
    trashSystem(normalizedPath: string): Promise<boolean>;

    /**
     * Write to a plaintext file.
     * If the file exists its content will be overwritten, otherwise the file will be created.
     *
     * @param normalizedPath - path to file, use {@link obsidian#normalizePath} to normalize beforehand.
     * @param data - new file content.
     * @param options - write options.
     * @returns A promise that resolves when the file is written.
     * @example
     * ```ts
     * await app.vault.adapter.write('foo/bar.md', 'baz');
     * ```
     * @official
     */
    write(normalizedPath: string, data: string, options?: DataWriteOptions): Promise<void>;

    /**
     * Write to a binary file.
     * If the file exists its content will be overwritten, otherwise the file will be created.
     *
     * @param normalizedPath - path to file, use {@link obsidian#normalizePath} to normalize beforehand.
     * @param data - the new file content.
     * @param options - write options.
     * @returns A promise that resolves when the file is written.
     * @example
     * ```ts
     * const response = await requestUrl('https://example.com/image.png');
     * await adapter.writeBinary('image.png', response.arrayBuffer);
     * ```
     * @official
     */
    writeBinary(normalizedPath: string, data: ArrayBuffer, options?: DataWriteOptions): Promise<void>;
  }
}
