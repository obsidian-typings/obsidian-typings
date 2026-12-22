import type { PublishSection } from './PublishSection.d.ts';

/**
 * The step of the Publish changes dialog that lists, creates and deletes sites.
 *
 * @public
 * @unofficial
 */
export interface PublishManageSitesSection extends PublishSection {
  /** The input for the id of a new site, `null` until the section has offered to create one. */
  slugInputEl: HTMLInputElement | null;

  /**
   * Create a site with the entered id and open its review step.
   *
   * @returns A promise that resolves when the site is created or an error is shown.
   */
  createSite(): Promise<void>;

  /**
   * Load the sites and show the section.
   *
   * @returns A promise that resolves when the section is shown.
   */
  show(): Promise<void>;
}
