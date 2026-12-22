import type { ViewState } from 'obsidian';

import type { SavedViewStateHolder } from './SavedViewStateHolder.d.ts';

/**
 * Runs the callback of `Workspace.iterateSavedViewStates` on a view state that the workspace does not hold itself.
 *
 * @param viewState - The view state. One with another type or with no `state` is skipped.
 * @param holder - What the state is kept in. Its title can be changed too. Not given when there is none.
 * @returns Whether the state was changed.
 * @public
 * @unofficial
 */
export type SavedViewStateVisitor = (viewState: null | undefined | ViewState, holder?: SavedViewStateHolder) => boolean;
