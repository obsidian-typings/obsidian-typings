/**
 * Encrypts and decrypts the paths, hashes and contents that Sync exchanges with its server.
 *
 * @public
 * @unofficial
 */
export interface SyncEncryptionProvider {
  /** The key that encrypts file contents. */
  cryptoKey: CryptoKey;

  /** The encryption version of the remote vault: `0`, `2` or `3`. */
  encryptionVersion: number;

  /** The hash of the vault key, sent to the server on connection. */
  keyHash: string;

  /**
   * Decrypt file contents.
   *
   * @param data - The encrypted contents.
   * @returns The contents.
   */
  decrypt(data: ArrayBuffer): Promise<ArrayBuffer>;

  /**
   * Decrypt a string that {@link SyncEncryptionProvider.deterministicEncodeStr} encrypted.
   *
   * @param text - The encrypted string.
   * @returns The string.
   */
  deterministicDecodeStr(text: string): Promise<string>;

  /**
   * Encrypt a string so that equal strings give equal results, as for paths and hashes.
   *
   * @param text - The string.
   * @returns The encrypted string.
   */
  deterministicEncodeStr(text: string): Promise<string>;

  /**
   * Encrypt file contents.
   *
   * @param data - The contents.
   * @returns The encrypted contents.
   */
  encrypt(data: ArrayBuffer): Promise<ArrayBuffer>;
}
