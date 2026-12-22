import type {
  App,
  SearchComponent
} from 'obsidian';

import type { PublishFileDiff } from './PublishFileDiff.d.ts';
import type { PublishFileListSection } from './PublishFileListSection.d.ts';
import type { PublishSection } from './PublishSection.d.ts';

/**
 * The review step of the Publish changes dialog, listing the changes to publish.
 *
 * @public
 * @unofficial
 */
export interface PublishReviewChangesSection extends PublishSection {
  /** Reference to the app. */
  app: App;

  /** The link to the current site. */
  currentlyPublishedToSiteNameEl: HTMLAnchorElement;

  /** The filter of the file lists. */
  filterComponent: SearchComponent;

  /** The message shown when there are no changes. */
  noChangesEl: HTMLParagraphElement;

  /** Every listed change, keyed by vault path. */
  pathToDiffMap: Record<string, PublishFileDiff>;

  /** The list of changed and deleted files. */
  sectionChanged: PublishFileListSection;

  /** The list of new files. */
  sectionNew: PublishFileListSection;

  /** The list of files already published unchanged. */
  sectionUnchanged: PublishFileListSection;

  /** The button that opens the included and excluded folders. */
  siteFiltersEl: HTMLSpanElement;

  /** The button that opens the site options. */
  siteOptionsEl: HTMLSpanElement;

  /** The dialog title while the section is open. */
  title: string;

  /**
   * Show the current site and link to it.
   *
   * @param slug - The slug of the site.
   */
  setCurrentSiteName(slug: string): void;

  /**
   * Scan for changes, refill the file lists and show the section.
   *
   * @returns A promise that resolves when the lists are filled.
   */
  show(): Promise<void>;

  /**
   * Publish the selected changes, or show a notice when none is selected.
   *
   * @returns A promise that resolves when the upload step is opened.
   */
  uploadChanges(): Promise<void>;
}
