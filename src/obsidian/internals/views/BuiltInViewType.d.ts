import type { ViewType } from '../../implementations/constants/ViewType.d.ts';

/**
 * Union type of all built-in view type string identifiers.
 *
 * @public
 * @unofficial
 */
export type BuiltInViewType = (typeof ViewType)[keyof typeof ViewType];
