import type { App } from 'obsidian';

import type { ExtractConstructor } from '../../../../internals/constructors/ExtractConstructor.d.ts';
import type { FootnotesView } from '../../../../internals/internal-plugins/footnotes/FootnotesView/FootnotesView.d.ts';

import { ViewType } from '../../../constants/ViewType.ts';
import { getViewConstructorByViewType } from './getViewConstructorByViewType.ts';

/**
 * Get the {@link FootnotesView} constructor.
 *
 * @param app - The app.
 * @returns The {@link FootnotesView} constructor.
 *
 * @public
 * @unofficial
 */
export function getFootnotesViewConstructor(app: App): ExtractConstructor<FootnotesView> {
  return getViewConstructorByViewType(app, ViewType.Footnotes);
}
