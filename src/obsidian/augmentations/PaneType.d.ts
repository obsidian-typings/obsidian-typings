export {};

declare module 'obsidian' {
  /**
   * Where to open a new leaf: in a new tab, a new split, or a new popout window.
   *
   * @deprecated - Added only for typing purposes. Use {@link PaneType} instead.
   */
  type PaneType__ = 'split' | 'tab' | 'window';
}
