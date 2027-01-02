import type { App } from 'obsidian';

import type { ExtractConstructor } from '../../../../internals/constructors/ExtractConstructor.d.ts';
import type { BuiltInViewsByType } from '../../../../internals/views/BuiltInViewsByType.d.ts';
import type { BuiltInViewType } from '../../../../internals/views/BuiltInViewType.d.ts';

import { ViewType } from '../../../constants/ViewType.ts';
import { getWorkspaceLeafConstructor } from '../../augmentations/getWorkspaceLeafConstructor.ts';

/**
 * Get the view constructor by view type.
 *
 * The view is created on a temporary leaf that is never put in the workspace, so the open tabs stay as they are and
 * none has to be open. The empty view has no creator, and comes from the leaf itself, which opens one.
 *
 * @param app - The app.
 * @param viewType - The view type.
 * @returns The view constructor.
 *
 * @public
 * @unofficial
 */
export function getViewConstructorByViewType<TViewType extends BuiltInViewType>(
  app: App,
  viewType: TViewType
): ExtractConstructor<BuiltInViewsByType[TViewType]> {
  const WorkspaceLeaf = getWorkspaceLeafConstructor();
  const leaf = new WorkspaceLeaf(app);
  try {
    if (viewType === ViewType.Empty) {
      return leaf.view.constructor as ExtractConstructor<BuiltInViewsByType[TViewType]>;
    }
    const viewCreator = app.viewRegistry.getViewCreatorByType(viewType);
    if (!viewCreator) {
      throw new Error('View creator not found');
    }
    const view = viewCreator(leaf);
    return view.constructor as ExtractConstructor<BuiltInViewsByType[TViewType]>;
  } finally {
    // Closes the empty view each new leaf opens.
    leaf.detach();
  }
}
