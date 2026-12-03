import type { NavAction } from './NavAction.d.ts';
import type { NavActionButton } from './NavActionButton.d.ts';
import type { NavActionButtonOptions } from './NavActionButtonOptions.d.ts';

/**
 * The actions of a view or of a navigation header.
 *
 * @public
 * @unofficial
 */
export interface NavActions {
  /** The actions. */
  actions: NavAction[];

  /** The buttons of the actions that have one. */
  buttons: Map<NavAction, NavActionButton>;

  /**
   * Add an action.
   *
   * @param action - The action.
   * @param parentEl - The element to add a button to.
   * @returns The button, or `undefined` without a parent element.
   */
  add(action: NavAction, parentEl?: HTMLElement): HTMLElement | undefined;

  /**
   * Add an action for an existing button.
   *
   * @param buttonEl - The button.
   * @param options - The icon and the title to use when the button has none.
   */
  addButton(buttonEl: HTMLElement, options: NavActionButtonOptions): void;

  /**
   * Get the actions to show in the menu, because their button is not shown.
   *
   * @returns The actions.
   */
  getMenuActions(): NavAction[];

  /** Remove the actions whose button has been detached. */
  removeDetached(): void;

  /** Redraw the buttons. */
  update(): void;

  /**
   * Redraw one button.
   *
   * @param action - The action.
   * @param buttonEl - The button.
   */
  updateButton(action: NavAction, buttonEl: HTMLElement): void;
}
