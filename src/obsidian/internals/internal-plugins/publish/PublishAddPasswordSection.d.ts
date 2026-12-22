import type { PublishSection } from './PublishSection.d.ts';

/**
 * The step of the Publish changes dialog that adds a password to the site.
 *
 * @public
 * @unofficial
 */
export interface PublishAddPasswordSection extends PublishSection {
  /** The nickname input. */
  nicknameFieldEl: HTMLInputElement;

  /** The password input. */
  passwordFieldEl: HTMLInputElement;

  /**
   * Clear the inputs and show the section.
   *
   * @returns A promise that resolves when the section is shown.
   */
  show(): Promise<void>;
}
