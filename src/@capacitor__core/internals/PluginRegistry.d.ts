import type { CapacitorAppPlugin } from '../../obsidian/internals/CapacitorAppPlugin/CapacitorAppPlugin.d.ts';
import type { CapacitorFilesystemPlugin } from '../../obsidian/internals/CapacitorFilesystemPlugin/CapacitorFilesystemPlugin.d.ts';

/**
 * Plugin registry.
 *
 * @public
 * @unofficial
 */
export interface PluginRegistry extends Record<string, unknown> {
  /** Obsidian's native app plugin. Registered only on a native mobile platform. */
  App?: CapacitorAppPlugin;

  /** Obsidian's native file system plugin. Registered only on a native mobile platform. */
  Filesystem?: CapacitorFilesystemPlugin;
}
