/**
 * The find-in-page owner of a native search.
 *
 * @public
 * @unofficial
 */
export interface NativeSearchFind {
  /**
   * Describe the find bar for the native field.
   *
   * @returns The description.
   */
  describe(): unknown;

  /** Called when the find in page is left. */
  onLeave(): void;

  /** Called when Enter is pressed in the native replace field. */
  onReplaceEnter?(): void;

  /**
   * Called when the native replace field changes.
   *
   * @param value - The value of the field.
   */
  onReplaceInput?(value: string): void;
}
