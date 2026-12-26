export {};

declare global {
  /**
   * Augments the built-in {@link ObjectConstructor} interface.
   */
  interface ObjectConstructor {
    /**
     * Iterates over the own properties of an object, stopping early if the callback returns `false`.
     *
     * @typeParam T - The type of the properties in the object.
     * @param $object - The object to check.
     * @param callback - Called for each property. Return `false` to stop iterating.
     * @param context - The context passed as `this` to the `callback`.
     * @returns `false` if the callback returned `false`, `true` otherwise.
     * @example
     * ```ts
     * console.log(Object.each({ a: 1, b: 2 }, function(this: { min: number }, value) { return value > this.min }, { min: 0 })); // true
     * console.log(Object.each({ a: 1, b: 2 }, function(this: { min: number }, value) { return value > this.min }, { min: 1 })); // false
     * ```
     * @official
     */
    each<T>(
      $object: Record<string, T>,
      callback: (value: T, key?: string) => boolean | void,
      context?: unknown
    ): boolean;

    /**
     * Checks if an object is empty.
     *
     * @param $object - The object to check.
     * @returns `true` if the object is empty, `false` otherwise.
     * @example
     * ```ts
     * console.log(Object.isEmpty({})); // true
     * console.log(Object.isEmpty({ a: 1 })); // false
     * ```
     * @official
     */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Required by official API for declaration merging.
    isEmpty($object: Record<string, any>): boolean;
  }
}
