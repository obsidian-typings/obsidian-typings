import type { ViewCreator } from 'obsidian';

import type { BuiltInViewCreatorsByType } from './BuiltInViewCreatorsByType.d.ts';

/**
 * Record mapping view type strings to their corresponding view creator functions.
 *
 * @public
 * @unofficial
 */
export interface ViewCreatorsByType extends Record<string, ViewCreator>, BuiltInViewCreatorsByType {
}
