import type {
  App,
  WorkspaceMobileDrawer
} from 'obsidian';

import { WorkspaceSidedock } from 'obsidian';

import type { ExtractConstructor } from '../../../internals/constructors/ExtractConstructor.d.ts';

/**
 * Get the {@link obsidian#WorkspaceMobileDrawer} constructor.
 *
 * The app does not export the class, so the constructor is read off the left drawer. Only the mobile layout has one,
 * once it is ready. The class of each drawer extends the returned one.
 *
 * @param app - The app.
 * @returns The {@link obsidian#WorkspaceMobileDrawer} constructor.
 * @throws If the workspace has no drawer: on desktop, or before the layout is ready.
 *
 * @public
 * @unofficial
 */
export function getWorkspaceMobileDrawerConstructor(app: App): ExtractConstructor<WorkspaceMobileDrawer> {
  const leftSplit = app.workspace.leftSplit as null | WorkspaceMobileDrawer | WorkspaceSidedock;
  if (!leftSplit || leftSplit instanceof WorkspaceSidedock) {
    throw new Error('The workspace has no mobile drawer. Only the mobile layout has one, once it is ready.');
  }
  return Object.getPrototypeOf(leftSplit.constructor) as ExtractConstructor<WorkspaceMobileDrawer>;
}
