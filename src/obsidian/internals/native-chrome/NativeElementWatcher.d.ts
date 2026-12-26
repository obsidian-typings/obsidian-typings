/**
 * Observes a set of elements, and reconnects its observer only when the set changes.
 *
 * @typeParam Observer - The type of the observer.
 * @public
 * @unofficial
 */
export interface NativeElementWatcher<Observer extends MutationObserver | ResizeObserver> {
  /** The elements added since the last {@link NativeElementWatcher.clear}. */
  addedEls: Element[];

  /** The observed elements. */
  els: Element[];

  /** The observer. */
  observer: Observer;

  /** The options the elements are observed with. */
  options: NonNullable<Parameters<Observer['observe']>[1]>;

  /**
   * Add an element to the next set.
   *
   * @param el - The element.
   */
  add(el: Element): void;

  /** Observe the added elements. */
  apply(): void;

  /** Forget the added elements. */
  clear(): void;

  /**
   * Observe a set of elements instead of the current one.
   *
   * @param els - The elements.
   */
  watch(els: Element[]): void;
}
