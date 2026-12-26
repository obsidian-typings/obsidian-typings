import type { NativeMessageHandler } from './NativeMessageHandler.d.ts';
import type { NativeTabZoomCover } from './NativeTabZoomCover.d.ts';
import type { NativeTabZoomOptions } from './NativeTabZoomOptions.d.ts';
import type { NativeTabZoomRun } from './NativeTabZoomRun.d.ts';

/**
 * The native animation between a page and its card in the tab switcher on Android.
 *
 * @public
 * @unofficial
 */
export interface NativeTabZoom {
  /** The animation that is running, or `null`. */
  currentRun: NativeTabZoomRun | null;

  /** Posts to the native side. */
  handler: NativeMessageHandler;

  /** The id of the next animation. */
  nextId: number;

  /** The cover that is not confirmed yet, or `null`. */
  pendingCover: NativeTabZoomCover | null;

  /**
   * Cover the page with a picture of it, so that the page can change under it.
   *
   * @returns A promise that resolves to the id of the animation, or to `null` when the page was not covered within a second.
   */
  cover(): Promise<null | number>;

  /**
   * Handle an event of the native side.
   *
   * @param phase - The phase, such as `covered` or `done`.
   * @param id - The id of the animation.
   * @param isFinished - Whether the animation ran to its end.
   */
  onEvent(phase: string, id: number, isFinished?: boolean): void;

  /**
   * Settle the pending cover.
   *
   * @param id - The id of the animation.
   * @param result - What {@link NativeTabZoom.cover} resolves to.
   * @returns Whether that cover was pending.
   */
  resolveCover(id: number, result: null | number): boolean;

  /**
   * Turn a running animation around.
   *
   * @param id - The id of the animation.
   * @param isOpening - Whether the tab switcher opens.
   */
  retarget(id: number, isOpening: boolean): void;

  /**
   * Run the animation of a covered page.
   *
   * @param id - The id of the animation.
   * @param options - The rectangles and colors of the page and of the card.
   * @param onDone - Called at the end, with whether the animation finished.
   */
  run(id: number, options: NativeTabZoomOptions, onDone: (isFinished: boolean) => void): void;

  /**
   * Stop an animation, and uncover the page.
   *
   * @param id - The id of the animation.
   */
  stop(id: number): void;
}
