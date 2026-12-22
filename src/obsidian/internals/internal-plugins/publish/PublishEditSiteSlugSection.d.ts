import type { PublishSection } from './PublishSection.d.ts';
import type { PublishSite } from './PublishSite.d.ts';

/**
 * The step of the Publish changes dialog that changes the slug of a site.
 *
 * @public
 * @unofficial
 */
export interface PublishEditSiteSlugSection extends PublishSection {
  /** The entered slug, `null` until the input changes. */
  newSlug: null | string;

  /** The site to change, `null` until {@link PublishEditSiteSlugSection.setSiteInfo} is called. */
  site: null | PublishSite;

  /** The slug input. */
  slugInputEl: HTMLInputElement;

  /**
   * Fill the input with the current slug.
   *
   * @param slug - The slug.
   */
  setExistingSlug(slug: string): void;

  /**
   * Set the site to change.
   *
   * @param site - The site.
   */
  setSiteInfo(site: PublishSite): void;
}
