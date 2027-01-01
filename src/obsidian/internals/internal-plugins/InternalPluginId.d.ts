import type { InternalPluginName } from '../../implementations/constants/InternalPluginName.d.ts';

/**
 * Union type of the ids of all internal plugins.
 *
 * @public
 * @unofficial
 */
export type InternalPluginId = (typeof InternalPluginName)[keyof typeof InternalPluginName];
