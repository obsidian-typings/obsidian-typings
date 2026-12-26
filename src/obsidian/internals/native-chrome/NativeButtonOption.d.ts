import type { NativeIcon } from './NativeIcon.d.ts';

/**
 * An option that a native button offers in its menu.
 *
 * @public
 * @unofficial
 */
export interface NativeButtonOption extends NativeIcon {
  /** The id of the option. */
  id: string;

  /** Whether the option is the selected one. */
  selected?: boolean;

  /** The text under the title. */
  subtitle?: string;

  /** The title of the option. */
  title: string;
}
