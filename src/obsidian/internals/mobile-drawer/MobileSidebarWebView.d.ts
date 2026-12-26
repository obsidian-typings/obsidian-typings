import type {
  Workspace,
  WorkspaceMobileDrawer
} from 'obsidian';

import type { NativeMessageHandler } from '../native-chrome/NativeMessageHandler.d.ts';
import type { MobileSidebarColors } from './MobileSidebarColors.d.ts';

/**
 * A native web view that holds a sidebar on a phone.
 *
 * @public
 * @unofficial
 */
export interface MobileSidebarWebView {
  /** Posts to the native side. */
  handler: NativeMessageHandler;

  /** Whether the web view was closed. */
  isGone: boolean;

  /** Whether the web view is raised over the whole screen, because a modal is open in it. */
  lifted: boolean;

  /** The side of the sidebar. */
  side: 'left' | 'right';

  /** The window of the web view. */
  win: Window;

  /** The workspace. */
  workspace: Workspace;

  /** The element that holds the drawer. */
  workspaceEl: HTMLDivElement;

  /**
   * Animate the sidebar to a position.
   *
   * @param x - The position to end at, in pixels.
   * @param velocity - The velocity to start with.
   * @param openX - The position when the sidebar is open, in pixels.
   */
  animate(x: number, velocity: number, openX: number): void;

  /**
   * Get the colors that go with the sidebar.
   *
   * @returns The colors.
   */
  getColors(): MobileSidebarColors;

  /**
   * Get the drawer on the side of the web view.
   *
   * @returns The drawer, or `null`.
   */
  getDrawer(): null | WorkspaceMobileDrawer;

  /**
   * Check whether the web view shows an open drawer.
   *
   * @returns Whether it does.
   */
  isOpen(): boolean;

  /** Make the main window the active one again. */
  releaseActiveWindow(): void;

  /**
   * Move the sidebar to a position.
   *
   * @param x - The position, in pixels.
   * @param openX - The position when the sidebar is open, in pixels.
   */
  slide(x: number, openX: number): void;

  /** Make the window of the web view the active one. */
  takeActiveWindow(): void;

  /**
   * Set the active window for a position of the sidebar.
   *
   * @param x - The position, in pixels.
   * @param openX - The position when the sidebar is open, in pixels.
   */
  updateActiveWindow(x: number, openX: number): void;
}
