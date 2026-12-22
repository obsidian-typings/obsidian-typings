import type { Runnable } from '../../Runnable.d.ts';
import type { PublishFileDiff } from './PublishFileDiff.d.ts';
import type { PublishSection } from './PublishSection.d.ts';

/**
 * The step of the Publish changes dialog that publishes the selected changes.
 *
 * @public
 * @unofficial
 */
export interface PublishUploadProgressSection extends PublishSection {
  /** The changes to publish. */
  changes: PublishFileDiff[];

  /** The element holding a row for each change. */
  changesContainer: HTMLDivElement;

  /** The button that stops the upload, or closes the dialog when it is finished. */
  doneButton: HTMLButtonElement;

  /** The row of each change, keyed by vault path. */
  pathToEl: Record<string, HTMLDivElement>;

  /** The running upload, `null` when there is none. */
  runnable: null | Runnable;

  /** The link to the site, shown when the upload is finished. */
  siteLinkEl: HTMLAnchorElement;

  /** The message shown when the upload is finished. */
  successMessageEl: HTMLDivElement;

  /**
   * Replace the changes to publish.
   *
   * @param changes - The changes.
   */
  addChanges(changes: PublishFileDiff[]): void;

  /**
   * Show the section and start the upload.
   *
   * @returns A promise that resolves when the upload has started.
   */
  show(): Promise<void>;

  /**
   * Upload or delete each change in turn.
   *
   * @returns A promise that resolves when every change is handled.
   */
  startUpload(): Promise<void>;
}
