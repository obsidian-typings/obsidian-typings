import type { ViewState } from 'obsidian';

import type { SavedViewStateHolder } from './SavedViewStateHolder.d.ts';

/**
 * Reads or changes a saved view state.
 *
 * @param viewState - The view state. Its `state` is set.
 * @param holder - What the state is kept in. Its title can be changed too. Not given when there is none.
 * @returns Whether the state was changed.
 * @public
 * @unofficial
 */
export type SavedViewStateCallback = (viewState: ViewState, holder?: SavedViewStateHolder) => boolean;
