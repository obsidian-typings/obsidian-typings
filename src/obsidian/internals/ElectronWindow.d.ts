import type { InteropElectronBrowserWindow as ElectronBrowserWindow } from '../../electron/interop/InteropElectronBrowserWindow.d.ts';

/**
 * Extended Electron BrowserWindow with internal properties.
 *
 * @public
 * @unofficial
 */
export interface ElectronWindow extends ElectronBrowserWindow {
  /**
   * Internal browser views attached to the window.
   */
  _browserViews: unknown;

  /**
   * Internal event handlers map.
   */
  _events: unknown;

  /**
   * Number of registered event handlers.
   */
  _eventsCount: unknown;

  /**
   * Web contents for the developer tools panel.
   */
  devToolsWebContents: unknown;

  /**
   * When the window last got the focus, as a `Date.now()` timestamp. Set by the main process.
   *
   * The renderer copies the members of the window once, when the page loads, so on a cold start this member is
   * missing. It is there only after the page is reloaded, for a window that had got the focus before.
   */
  focusTime?: number;

  /**
   * Whether the page of the window finished loading. Set by the main process on a vault window, never on a popout
   * window.
   *
   * The renderer copies the members of the window once, when the page loads, so on a cold start this member is
   * missing. It is there only after the page is reloaded.
   */
  loaded?: boolean;

  /**
   * Sets the zoom level of the window frame.
   *
   * @param level - The zoom level to apply. `0` is the default size.
   */
  setFrameZoomLevel(level: number): void;
}
