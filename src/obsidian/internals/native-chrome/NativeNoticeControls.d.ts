/**
 * Lets the native interface ask about a notice.
 *
 * @public
 * @unofficial
 */
export interface NativeNoticeControls {
  /** Show the notice in the page instead. */
  showInPage(): void;

  /**
   * Check whether the notice stays open.
   *
   * @returns Whether it does.
   */
  staysOpen(): boolean;
}
