import type { Rect } from '@codemirror/view';

export {};

declare module '@codemirror/view' {
  interface WidgetType {
    /**
     * The estimated height this widget will have, to be used when estimating the height of
     * content that hasn't been drawn. May return -1 to indicate you don't know.
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link estimatedHeight} instead.
     */
    readonly estimatedHeight__?: number;

    /**
     * For inline widgets that are displayed inline and introduce line breaks, this must
     * indicate the amount of line breaks they introduce.
     *
     * @default `0`
     * @official
     * @deprecated - Added only for typing purposes. Use {@link lineBreaks} instead.
     */
    readonly lineBreaks__?: number;

    /**
     * Override the way screen coordinates for positions at/in the widget are found.
     *
     * @param dom - The DOM element.
     * @param pos - The offset into the widget.
     * @param side - The side of the position being queried.
     * @returns The rectangle or `null`.
     * @official
     */
    coordsAt(dom: HTMLElement, pos: number, side: number): null | Rect;

    /**
     * This is called when an instance of the widget is removed from the editor view.
     *
     * @param dom - The DOM element being removed.
     * @official
     */
    destroy(dom: HTMLElement): void;

    /**
     * Can be used to configure which kinds of events inside the widget should be ignored by
     * the editor. The default is to ignore all events.
     *
     * @param $event - The event.
     * @returns Whether to ignore the event.
     * @official
     */
    ignoreEvent($event: Event): boolean;
  }
}
