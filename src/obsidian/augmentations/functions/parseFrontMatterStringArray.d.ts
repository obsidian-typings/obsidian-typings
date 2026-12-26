export {};

declare module 'obsidian' {
  /**
   * Parses a frontmatter entry as an array of strings. A single string value is returned as a one-element array.
   *
   * @param frontmatter - The frontmatter object.
   * @param key - The key, or a pattern to match keys against.
   * @returns The trimmed string values, or `null` if the key is not found.
   *
   * @example
   * ```ts
   * console.log(parseFrontMatterStringArray({ foo: ['bar', 'baz'] }, 'foo')); // ['bar', 'baz']
   * console.log(parseFrontMatterStringArray({ foo: 'bar baz' }, 'foo')); // ['bar baz']
   * console.log(parseFrontMatterStringArray({ foo: ['bar', 'baz'] }, /fo./)); // ['bar', 'baz']
   * ```
   *
   * @official
   */

  export function parseFrontMatterStringArray(
    frontmatter: unknown,
    key: RegExp | string
  ): null | string[];
}
