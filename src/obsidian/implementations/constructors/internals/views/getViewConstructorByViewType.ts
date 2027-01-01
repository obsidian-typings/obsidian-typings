import type { App } from 'obsidian';

import type { ExtractConstructor } from '../../../../internals/constructors/ExtractConstructor.d.ts';
import type { BuiltInViewsByType } from '../../../../internals/views/BuiltInViewsByType.d.ts';
import type { BuiltInViewType } from '../../../../internals/views/BuiltInViewType.d.ts';

/**
 * Get the view constructor by view type.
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
  const leaf = app.workspace.createLeafInTabGroup();
  try {
    const viewCreator = app.viewRegistry.getViewCreatorByType(viewType);
    if (!viewCreator) {
      throw new Error('View creator not found');
    }
    const view = viewCreator(leaf);
    return view.constructor as ExtractConstructor<BuiltInViewsByType[TViewType]>;
  } finally {
    leaf.detach();
  }
}
