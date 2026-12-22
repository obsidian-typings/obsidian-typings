import type { LiteralStringUnion } from '../LiteralStringUnion.d.ts';

/**
 * A community or private plugin named by the policy that manages the app.
 *
 * @public
 * @unofficial
 */
export interface ManagedPluginEntry {
  /** Whether the plugin is always enabled (`'forced'`), or enabled once by default (`'default'`). */
  enable?: LiteralStringUnion<'default' | 'forced'>;

  /** The id of the plugin. */
  id: string;

  /** Where a private plugin is downloaded from. */
  url?: string;

  /** The approved version, or `null` when there is none. */
  version: null | string;
}
