import type {
  IconName,
  TooltipOptions
} from 'obsidian';

import type { ControlButtonGroup } from './ControlButtonGroup.d.ts';
import type { ControlButtonMenu } from './ControlButtonMenu.d.ts';
import type { ControlButtonState } from './ControlButtonState.d.ts';

/**
 * A button whose state is kept in one object, so that the native mobile interface can draw it too.
 *
 * @public
 * @unofficial
 */
export interface ControlButton {
  /** Whether the button is active. */
  readonly active: boolean | undefined;

  /** The element of the button. */
  el: HTMLElement;

  /** Whether the button is enabled. */
  readonly enabled: boolean;

  /** The group the button is in. */
  group: ControlButtonGroup | null;

  /** Whether the button is hidden. */
  readonly hidden: boolean;

  /** The icon of the button. */
  readonly icon: IconName;

  /** The element that holds the icon. */
  iconEl: HTMLElement | null;

  /** The menu of the button. */
  readonly menu: ControlButtonMenu | undefined;

  /** A value that changes whenever the content of the menu does. */
  readonly menuVersion: string | undefined;

  /** Whether the button opens a list. */
  readonly opensList: boolean;

  /** The options the button offers. */
  readonly options: unknown;

  /** The role the button was created with. */
  ownRole: string | undefined;

  /** The role of the button in its group. */
  readonly role: string | undefined;

  /** The state the button is drawn from. */
  state: ControlButtonState;

  /** The title of the button. */
  readonly title: string;

  /** Tooltip options, or `null` when the title is not shown as a tooltip. */
  tooltip: null | TooltipOptions;

  /**
   * Tell the group that the button changed.
   *
   * @returns The button.
   */
  changed(): this;

  /** Draw the active state. */
  drawActive(): void;

  /** Draw the enabled state. */
  drawEnabled(): void;

  /** Draw the hidden state. */
  drawHidden(): void;

  /** Draw the icon. */
  drawIcon(): void;

  /** Draw the title. */
  drawTitle(): void;

  /**
   * Run the click handler, or click the element when there is none.
   *
   * @param $event - The mouse event, when there is one.
   */
  onClick($event?: MouseEvent): void;

  /**
   * Pick one of the options.
   *
   * @param option - The option to pick.
   */
  pick(option: string): void;

  /**
   * Set the active state.
   *
   * @param active - Whether the button is active.
   * @returns The button.
   */
  setActive(active: boolean): this;

  /**
   * Set the enabled state.
   *
   * @param enabled - Whether the button is enabled.
   * @returns The button.
   */
  setEnabled(enabled: boolean): this;

  /**
   * Show or hide the button.
   *
   * @param hidden - Whether the button is hidden.
   * @returns The button.
   */
  setHidden(hidden: boolean): this;

  /**
   * Set the icon.
   *
   * @param icon - The icon.
   * @returns The button.
   */
  setIcon(icon: IconName): this;

  /**
   * Set the menu.
   *
   * @param menu - The menu.
   * @returns The button.
   */
  setMenu(menu?: ControlButtonMenu): this;

  /**
   * Set the menu version.
   *
   * @param menuVersion - The menu version.
   * @returns The button.
   */
  setMenuVersion(menuVersion: string): this;

  /**
   * Set the click handler.
   *
   * @param onClick - The click handler.
   * @returns The button.
   */
  setOnClick(onClick: ControlButtonState['onClick']): this;

  /**
   * Set whether the button opens a list.
   *
   * @param opensList - Whether the button opens a list.
   * @returns The button.
   */
  setOpensList(opensList: boolean): this;

  /**
   * Set the options the button offers.
   *
   * @param options - The options.
   * @returns The button.
   */
  setOptions(options: unknown): this;

  /**
   * Set the title.
   *
   * @param title - The title.
   * @returns The button.
   */
  setTitle(title: string): this;
}
