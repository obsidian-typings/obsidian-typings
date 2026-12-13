/**
 * An action of a menu, listed by the quick switcher when it searches a file menu.
 *
 * @public
 * @unofficial
 */
export interface MenuAction {
  /** Whether the action starts a new section. */
  sectionStart: boolean;

  /** The title of the action, prefixed with the titles of its submenus. */
  title: string;

  /** Whether the action is a warning. */
  warning: boolean;

  /**
   * Run the action, unless it or one of its parent items is disabled.
   *
   * @param evt - The event that runs it.
   */
  trigger(evt: KeyboardEvent | MouseEvent): void;
}
