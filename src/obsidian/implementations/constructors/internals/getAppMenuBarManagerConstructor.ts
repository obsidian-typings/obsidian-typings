import type { App } from 'obsidian';

import type { AppMenuBarManager } from '../../../internals/AppMenuBarManager.d.ts';
import type { ExtractConstructor } from '../../../internals/constructors/ExtractConstructor.d.ts';

/**
 * Get the {@link AppMenuBarManager} constructor.
 *
 * @param app - The app instance.
 * @returns The {@link AppMenuBarManager} constructor.
 * @throws If the app has no menu bar manager, which is the case on mobile.
 *
 * @public
 * @unofficial
 */
export function getAppMenuBarManagerConstructor(app: App): ExtractConstructor<AppMenuBarManager> {
  if (!app.appMenuBarManager) {
    throw new Error('The app menu bar manager exists only in the desktop app.');
  }
  return app.appMenuBarManager.constructor as ExtractConstructor<AppMenuBarManager>;
}
