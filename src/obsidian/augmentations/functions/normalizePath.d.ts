export {};

declare module 'obsidian' {
  /**
   * Normalizes a path: uses forward slashes, removes duplicate, leading and trailing slashes,
   * replaces non-breaking spaces with regular spaces, and applies Unicode NFC normalization.
   *
   * @param path - The path to normalize.
   * @returns The normalized path.
   *
   * @example
   * ```ts
   * normalizePath('foo/bar'); // foo/bar
   * normalizePath('/foo/bar'); // foo/bar
   * normalizePath('foo/bar/'); // foo/bar
   * normalizePath('foo//bar'); // foo/bar
   * normalizePath('foo\\bar'); // foo/bar
   * normalizePath('foo\u00A0bar'); // foo bar
   * normalizePath('foo\u202Fbar'); // foo bar
   * ```
   *
   * @official
   */

  export function normalizePath(path: string): string;
}
