/**
 * The result of the check of a managed plugin.
 *
 * @public
 * @unofficial
 */
export interface ManagedPluginCheck {
  /** The hash of the approved files, or `null` when they are not usable. Absent when no source holds the plugin. */
  bundle?: null | string;

  /** Why the plugin is not available. */
  error?: string;
}
