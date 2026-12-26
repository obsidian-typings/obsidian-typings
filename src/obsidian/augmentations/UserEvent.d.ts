export {};

declare module 'obsidian' {
  /**
   * An event triggered by the user, such as a mouse or keyboard event.
   *
   * @deprecated - Added only for typing purposes. Use {@link UserEvent} instead.
   */
  type UserEvent__ = KeyboardEvent | MouseEvent | PointerEvent | TouchEvent;
}
