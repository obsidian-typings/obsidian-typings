import type { BuiltInViewsByType } from '../views/BuiltInViewsByType.d.ts';
import type { BuiltInViewType } from '../views/BuiltInViewType.d.ts';
import type { TypedViewCreator } from '../views/TypedViewCreator.d.ts';

/**
 * Mapping from the built-in view types to their typed view creator functions.
 *
 * @public
 * @unofficial
 */
export type BuiltInViewCreatorsByType = {
  [TViewType in BuiltInViewType]: TypedViewCreator<BuiltInViewsByType[TViewType]>;
};
