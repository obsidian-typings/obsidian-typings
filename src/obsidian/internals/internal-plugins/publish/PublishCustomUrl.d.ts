/**
 * The custom domain of a Publish site, as {@link PublishPluginInstance.apiCustomUrl} returns it.
 *
 * @public
 * @unofficial
 */
export interface PublishCustomUrl {
  /** Whether visitors are redirected to the custom domain. */
  redirect: boolean;

  /** The custom domain; empty or absent when there is none. */
  url?: null | string;
}
