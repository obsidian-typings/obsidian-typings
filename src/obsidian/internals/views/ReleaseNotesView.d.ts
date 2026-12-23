import type { ItemView } from 'obsidian';

import type { ViewType } from '../../implementations/constants/ViewType.d.ts';

/**
 * View for displaying Obsidian release notes.
 *
 * @public
 * @unofficial
 */
export interface ReleaseNotesView extends ItemView {
  /**
   * The version whose release notes are shown.
   */
  version: string;

  /**
   * Get the current view type.
   *
   * @returns The view type identifier.
   */
  getViewType(): typeof ViewType.ReleaseNotes;

  /**
   * Renders the release notes.
   *
   * @returns A promise that resolves when the release notes are rendered.
   */
  render(): Promise<void>;

  /**
   * Fetch the release notes of a version and render them. A failed fetch renders a retry link instead.
   *
   * @param el - The element to render into. Its content is replaced.
   * @param version - The version of the release notes.
   * @returns A promise that resolves when the release notes are rendered.
   */
  renderReleaseNotes(el: HTMLElement, version: string): Promise<void>;

  /**
   * Render the patch notes of a version into an element that is still empty.
   *
   * @param el - The element to render into.
   * @param version - The version to display patch notes for.
   * @returns A promise that resolves when the patch notes are rendered.
   */
  showPatchNotes(el: HTMLElement, version: string): Promise<void>;
}
