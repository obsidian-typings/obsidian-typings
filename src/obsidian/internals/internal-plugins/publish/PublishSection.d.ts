import type { PublishModal } from './PublishModal.d.ts';

/**
 * A step of the Publish changes dialog.
 *
 * @public
 * @unofficial
 */
export interface PublishSection {
  /** The section's root element. */
  el: HTMLDivElement;

  /** The dialog the section belongs to. */
  parentModal: PublishModal;

  /** The dialog title while the section is open, `null` to keep the current one. */
  title: null | string;

  /** Hide the section. */
  hide(): void;

  /**
   * Fill the section and show it.
   *
   * @returns A promise that resolves when the section is shown, for the sections that load data.
   */
  show(): Promise<void> | void;
}
