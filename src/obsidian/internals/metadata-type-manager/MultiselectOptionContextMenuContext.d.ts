/**
 * What the option renderer of a {@link Multiselect} gets.
 *
 * @public
 * @unofficial
 */
export interface MultiselectOptionContextMenuContext {
  /**
   * The element of the option context.
   */
  el: HTMLDivElement;

  /**
   * The pill element of the option context.
   */
  pillEl: HTMLDivElement;
}
