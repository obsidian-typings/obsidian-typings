import type { PublishPassword } from './PublishPassword.d.ts';
import type { PublishSection } from './PublishSection.d.ts';

/**
 * The step of the Publish changes dialog that lists the passwords of the site.
 *
 * @public
 * @unofficial
 */
export interface PublishListPasswordSection extends PublishSection {
  /** The passwords, `null` when the site has none. */
  passwords: null | PublishPassword[];

  /**
   * Replace the passwords, without updating the section.
   *
   * @param passwords - The passwords.
   */
  setPasswords(passwords: null | PublishPassword[]): void;

  /** Rebuild the section from the passwords. */
  updateDisplay(): void;
}
