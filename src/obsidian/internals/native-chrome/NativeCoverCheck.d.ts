/**
 * Tells whether a canvas menu covers a group of canvas controls.
 *
 * @public
 * @unofficial
 */
export interface NativeCoverCheck {
  /** Whether the group was covered when the interface was last posted. */
  covered: boolean;

  /**
   * Check whether the group is covered now.
   *
   * @returns Whether it is.
   */
  isCovered(): boolean;
}
