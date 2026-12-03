import type { ControlButton } from './ControlButton.d.ts';

/**
 * A group of control buttons that share a place in the interface.
 *
 * @public
 * @unofficial
 */
export interface ControlButtonGroup {
  /** The buttons in the group. */
  buttons: ControlButton[];

  /** The element that holds the buttons. */
  el: HTMLElement | null;

  /** Whether the group is hidden. */
  hidden: boolean;

  /** The key that tells apart groups in one slot. */
  key: string | undefined;

  /** Whether the group is as wide as its buttons. */
  sizedToButtons: boolean;

  /** The place of the group, such as `'header'`, `'sheet'`, `'sidebar'` or `'canvas'`. */
  slot: string;

  /**
   * Add buttons to the group.
   *
   * @param buttons - The buttons to add.
   * @returns The group.
   */
  add(...buttons: ControlButton[]): this;

  /**
   * Report a change of the group.
   *
   * @returns The group.
   */
  changed(): this;

  /**
   * Get a button by its role.
   *
   * @param role - The role.
   * @returns The button, or `null`.
   */
  get(role: string): ControlButton | null;

  /**
   * Replace the buttons of the group.
   *
   * @param buttons - The new buttons.
   * @returns The group.
   */
  setButtons(buttons: ControlButton[]): this;

  /**
   * Show or hide the group.
   *
   * @param hidden - Whether the group is hidden.
   * @returns The group.
   */
  setHidden(hidden: boolean): this;

  /**
   * Set whether the group is as wide as its buttons.
   *
   * @param sizedToButtons - Whether it is.
   * @returns The group.
   */
  setSizedToButtons(sizedToButtons: boolean): this;
}
