import type { Modal } from 'obsidian';

import type { PublishAddPasswordSection } from './PublishAddPasswordSection.d.ts';
import type { PublishEditSiteSlugSection } from './PublishEditSiteSlugSection.d.ts';
import type { PublishFileDiff } from './PublishFileDiff.d.ts';
import type { PublishListPasswordSection } from './PublishListPasswordSection.d.ts';
import type { PublishManageSitesSection } from './PublishManageSitesSection.d.ts';
import type { PublishPluginInstance } from './PublishPluginInstance.d.ts';
import type { PublishReviewChangesSection } from './PublishReviewChangesSection.d.ts';
import type { PublishSection } from './PublishSection.d.ts';
import type { PublishSite } from './PublishSite.d.ts';
import type { PublishUploadProgressSection } from './PublishUploadProgressSection.d.ts';

/**
 * The Publish changes dialog.
 *
 * @public
 * @unofficial
 */
export interface PublishModal extends Modal {
  /** The step that adds a password. */
  addPasswordSection: PublishAddPasswordSection;

  /** The step to open instead of the review step, the next time the dialog opens. */
  autoLoadSection: null | PublishSection;

  /** The step that sets the custom domain. */
  configureCustomDomainSection: PublishSection;

  /** The open step, `null` when there is none. */
  currentSection: null | PublishSection;

  /** The step that changes the site slug. */
  editSiteSlugSection: PublishEditSiteSlugSection;

  /** The error message. */
  errorMessageEl: HTMLDivElement;

  /** The step that lists the passwords. */
  listPasswordSection: PublishListPasswordSection;

  /** The loading indicator. */
  loaderEl: HTMLDivElement;

  /** The step that lists the sites. */
  manageSitesSection: PublishManageSitesSection;

  /** The step shown when the user is not logged in. */
  noAccountSection: PublishSection;

  /** The step shown when there is no connection. */
  offlineSection: PublishSection;

  /** The Publish plugin instance. */
  plugin: PublishPluginInstance;

  /** The review step, listing the changes to publish. */
  reviewChangesSection: PublishReviewChangesSection;

  /** The step that sets the included and excluded folders. */
  siteFiltersSection: PublishSection;

  /** The step that sets the site options. */
  siteOptionsSection: PublishSection;

  /** The step that publishes the selected changes. */
  uploadProgressSection: PublishUploadProgressSection;

  /**
   * Accept a site another user shares, and open the list of sites.
   *
   * @param siteId - The site id.
   * @param code - The code of the invitation.
   * @returns A promise that resolves when the list is open.
   */
  acceptSiteShare(siteId: string, code: unknown): Promise<void>;

  /**
   * Open a step instead of the review step, the next time the dialog opens.
   *
   * @param section - The step.
   */
  autoLoad(section: PublishSection): void;

  /** Hide the open step and the error message. */
  closeSection(): void;

  /**
   * Delete a site, and open the list of sites.
   *
   * @param siteId - The site id.
   * @returns A promise that resolves when the list is open.
   */
  deleteSite(siteId: string): Promise<void>;

  /**
   * Leave a site another user shares, and open the list of sites.
   *
   * @param siteId - The site id.
   * @param shareUid - The id of the share, as the server gives it.
   * @returns A promise that resolves when the list is open.
   */
  deleteSiteShare(siteId: string, shareUid: unknown): Promise<void>;

  /**
   * Open the step that changes the slug of a site.
   *
   * @param site - The site.
   * @param slug - The current slug.
   * @returns A promise that resolves when the step is shown.
   */
  editSlug(site: PublishSite, slug: string): Promise<void>;

  /**
   * Show the message of an error.
   *
   * @param error - The error.
   */
  handleError(error: Error): void;

  /** Hide the error message. */
  hideError(): void;

  /**
   * Open the step that adds a password.
   *
   * @returns A promise that resolves when the step is shown.
   */
  openAddPassword(): Promise<void>;

  /**
   * Open the list of sites.
   *
   * @returns A promise that resolves when the step is shown.
   */
  openManageSites(): Promise<void>;

  /**
   * Open the review step.
   *
   * @returns A promise that resolves when the step is shown.
   */
  openReviewChanges(): Promise<void>;

  /**
   * Open a step in place of the current one.
   *
   * @param section - The step.
   * @returns A promise that resolves when the step is shown.
   */
  openSection(section: PublishSection): Promise<void>;

  /**
   * Set the dialog title.
   *
   * @param title - The title.
   */
  setTitleText(title: string): void;

  /**
   * Show an error message.
   *
   * @param message - The message.
   */
  showError(message: string): void;

  /**
   * Load the passwords and open the step that lists them.
   *
   * @returns A promise that resolves when the step is shown.
   */
  showPasswords(): Promise<void>;

  /**
   * Open the upload step and publish changes.
   *
   * @param changes - The changes.
   * @returns A promise that resolves when the step is opened, before the upload ends.
   */
  uploadChanges(changes: PublishFileDiff[]): Promise<void>;
}
