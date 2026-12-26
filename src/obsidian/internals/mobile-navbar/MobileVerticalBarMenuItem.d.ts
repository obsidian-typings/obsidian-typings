import type { NativeIcon } from '../native-chrome/NativeIcon.d.ts';

/**
 * A menu item as the native vertical bar takes it.
 *
 * @public
 * @unofficial
 */
export interface MobileVerticalBarMenuItem extends NativeIcon {
  /** Whether the item is checked. */
  checked: boolean;

  /** Whether the item is a warning. */
  destructive: boolean;

  /** Whether the item is enabled. */
  enabled: boolean;

  /** The id of the item: `<menu id>:<item index>`. {@link MobileNavbar.runAction} takes it. */
  id: string;

  /** The section of the item. */
  section: string;

  /** The title of the item. */
  title: string;
}
