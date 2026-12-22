import type { EditorView } from '@codemirror/view';

import type { LivePreviewImageRange } from './LivePreviewImageRange.d.ts';

/**
 * Selects, resizes and edits the images of a live preview editor.
 *
 * @public
 * @unofficial
 */
export interface LivePreviewImageController {
  /** Range of the selected image, or `null` when no image is selected. */
  selectedImageRange: LivePreviewImageRange | null;

  /** The editor view. */
  view: EditorView;

  /**
   * Delete the selected image.
   *
   * @returns Whether an image was selected.
   */
  deleteSelectedImage(): boolean;

  /**
   * Reveal the source of the selected image with its display text selected.
   *
   * @returns Whether the source was revealed.
   */
  editSelectedImageAlias(): boolean;

  /**
   * Reveal the source of the selected image with its URL selected, or leave the image source being edited.
   *
   * @returns Whether anything was done.
   */
  editSelectedImageUrl(): boolean;

  /**
   * Select the image next to the cursor, or move the cursor out of the selected one.
   *
   * @param isForward - Whether to move towards the end of the document.
   * @returns Whether anything was done.
   */
  enterOrExitImage(isForward: boolean): boolean;

  /**
   * Leave the image source being edited and select the image.
   *
   * @returns Whether an image source was being edited.
   */
  exitImageEdit(): boolean;

  /**
   * Restore the selected image to its natural size.
   *
   * @returns Whether an image was selected.
   */
  resetSelectedImageSize(): boolean;

  /**
   * Change the width of the selected image.
   *
   * @param direction - Whether to grow or shrink the image.
   * @param stepCount - The number of steps to change the width by. Defaults to `1`.
   * @returns Whether an image was selected.
   */
  resizeSelectedImage(direction: 'grow' | 'shrink', stepCount?: number): boolean;

  /**
   * Select an image.
   *
   * @param range - The range of the image, or `null` to select none.
   */
  setSelectedImage(range: LivePreviewImageRange | null): void;

  /**
   * Open the selected image zoomed in.
   *
   * @returns Whether an image was selected.
   */
  showSelectedImage(): boolean;
}
