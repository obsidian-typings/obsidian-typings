import type { ExtractConstructor } from '../internals/constructors/ExtractConstructor.d.ts';
import type { EventsEntry } from '../internals/EventsEntry.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A base class for any module that emits events for components to listen to. Emitters fire events with `trigger()` and consumers listen for events with `on()`.
   *
   * @since 0.9.7
   */
  interface Events {
    /**
     * Internal storage of registered event handlers by event name.
     *
     * @unofficial
     */
    _: Record<string, EventsEntry[]>;

    /**
     * Constructor.
     *
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<Events\>}.
     *
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(): this;

    /**
     * Remove an event listener.
     *
     * @param name - The name of the event.
     * @param callback - The callback to remove.
     * @example
     * ```ts
     * events.off('my-event', myListener);
     * ```
     * @official
     * @since 0.9.7
     */
    off(name: string, callback: (...data: unknown[]) => unknown): void;

    /**
     * Remove an event listener by reference.
     *
     * @param ref - The reference to the event listener.
     * @example
     * ```ts
     * events.offref(myRef);
     * ```
     * @official
     * @since 0.9.7
     */
    offref(ref: EventRef): void;

    /**
     * Add an event listener.
     *
     * @param name - The name of the event.
     * @param callback - The callback to call when the event is triggered.
     * @param ctx - The context passed as `this` to the `callback`.
     * @returns A reference to the event listener.
     * @example
     * ```ts
     * events.on('my-event', (arg1, arg2) => {
     *     console.log(arg1, arg2);
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    on(name: string, callback: (...data: unknown[]) => unknown, ctx?: unknown): EventRef;

    /**
     * Trigger an event, executing all the listeners in order even if some of them throw an error.
     *
     * @param name - The name of the event.
     * @param data - The data to pass to the event listeners.
     * @example
     * ```ts
     * events.trigger('my-event', 'arg1', 'arg2');
     * ```
     * @official
     * @since 0.9.7
     */
    trigger(name: string, ...data: unknown[]): void;

    /**
     * Call a single event listener. If the listener throws, the error is rethrown asynchronously so it doesn't interrupt the caller.
     *
     * @param evt - The event reference.
     * @param args - The data to pass to the event listeners.
     * @example
     * ```ts
     * events.tryTrigger(myRef, ['arg1', 'arg2']);
     * ```
     * @official
     * @since 0.9.7
     */
    tryTrigger(evt: EventRef, args: unknown[]): void;
  }
}
