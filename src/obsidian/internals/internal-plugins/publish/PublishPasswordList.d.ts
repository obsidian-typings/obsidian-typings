import type { PublishPassword } from './PublishPassword.d.ts';

/**
 * The passwords of a Publish site, as {@link PublishPluginInstance.apiGetPassword} returns them.
 *
 * @public
 * @unofficial
 */
export interface PublishPasswordList {
  /** The passwords, `null` when the site has none. */
  pass: null | PublishPassword[];
}
