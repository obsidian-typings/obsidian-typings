import type {
  App,
  WorkspaceMobileDrawer
} from 'obsidian';

import type { NativeElementWatcher } from './NativeElementWatcher.d.ts';
import type { NativeFrame } from './NativeFrame.d.ts';
import type { NativeMessageHandler } from './NativeMessageHandler.d.ts';

/**
 * Reports the frames of moving elements to the native side of the mobile app.
 *
 * @public
 * @unofficial
 */
export interface NativeFrameTracker {
  /** The app. */
  app: App;

  /** Posts to the native side. */
  handler: NativeMessageHandler;

  /** The frames that were last posted, as JSON. */
  lastFrames: string;

  /** Watches the style of the elements that move. */
  moveWatcher: NativeElementWatcher<MutationObserver>;

  /** The number of animation frames in a row in which nothing moved. */
  stillFrames: number;

  /** Gets the clip of each tracked group, by id. */
  trackedClips: Map<string, () => NativeFrame>;

  /** The element of each tracked group, or a callback that gets its frame, by id. */
  trackedEls: Map<string, (() => NativeFrame) | HTMLElement>;

  /** The id of the pending animation frame, or `null`. */
  trackingFrame: null | number;

  /** Watches the classes of the workspace. */
  workspaceWatcher: NativeElementWatcher<MutationObserver>;

  /** Forget all groups. */
  clear(): void;

  /**
   * Track the clip of a group.
   *
   * @param id - The id of the group.
   * @param getClip - Gets the clip.
   */
  clip(id: string, getClip: () => NativeFrame): void;

  /**
   * Track the frame of a group.
   *
   * @param id - The id of the group.
   * @param source - The element, or a callback that gets the frame.
   */
  follow(id: string, source: (() => NativeFrame) | HTMLElement): void;

  /**
   * Get the sidebars.
   *
   * @returns The sidebars.
   */
  getDrawers(): WorkspaceMobileDrawer[];

  /**
   * Get the elements that move groups with them.
   *
   * @returns The elements.
   */
  getMovingEls(): HTMLElement[];

  /** Post the frames that changed, and go on while something moves. */
  onFrame(this: void): void;

  /** Start to post the frames. */
  track(): void;

  /**
   * Track a group of a sidebar while the sidebar is resized.
   *
   * @param id - The id of the group.
   * @param drawer - The sidebar.
   * @param getFrame - Gets the frame of the group.
   */
  trackDocking(id: string, drawer: WorkspaceMobileDrawer, getFrame: () => NativeFrame | null): void;

  /** Watch the workspace and the elements that move. */
  watchMoves(): void;
}
