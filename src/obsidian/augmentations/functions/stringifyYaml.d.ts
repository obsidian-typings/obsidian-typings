export {};

declare module 'obsidian' {
  /**
   * Converts an object to a YAML string.
   *
   * @param obj - The object to stringify.
   * @returns The stringified object.
   *
   * @example
   * ```ts
   * console.log(stringifyYaml({ foo: 'bar' })); // foo: bar
   * ```
   *
   * @official
   */

  export function stringifyYaml(obj: unknown): string;
}
