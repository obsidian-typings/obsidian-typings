export {};

declare module 'obsidian' {
  /**
   * Returns `true` if the API version is equal to or higher than the requested version.
   * Use this to limit functionality that require specific API versions to avoid
   * crashing on older Obsidian builds.
   *
   * @param version - The minimum version.
   * @returns `true` if the API version is equal or higher than the requested version.
   *
   * @example
   * ```ts
   * console.log(requireApiVersion('1.8.9')); // true
   * ```
   *
   * @official
   */

  export function requireApiVersion(version: string): boolean;
}
