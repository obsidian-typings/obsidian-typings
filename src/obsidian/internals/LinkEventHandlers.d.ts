import type { LinkEventHandlersContext } from './LinkEventHandlersContext.d.ts';

/**
 * The handlers of the DOM events on the links and tags of rendered Markdown.
 *
 * @public
 * @unofficial
 */
export interface LinkEventHandlers {
  /**
   * Constructor.
   *
   * To get the constructor instance, use `getDomEventsHandlersConstructor` from `@mnaoumov/obsidian-lib/constructors/get-dom-events-handlers-constructor`.
   *
   * @param info - The info.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor__?(info: LinkEventHandlersContext): this;

  /**
   * Handles the external link click event.
   *
   * @param evt - The mouse event.
   * @param targetEl - The target element.
   * @param linkText - The link text.
   * @returns The result of handling the click.
   */
  onExternalLinkClick(evt: MouseEvent, targetEl: HTMLElement, linkText: string): unknown;

  /**
   * Handles the external link right click event.
   *
   * @param evt - The mouse event.
   * @param targetEl - The target element.
   * @param linkText - The link text.
   * @returns The result of handling the right click.
   */
  onExternalLinkRightClick(evt: MouseEvent, targetEl: HTMLElement, linkText: string): unknown;

  /**
   * Handles the internal link click event.
   *
   * @param evt - The mouse event.
   * @param targetEl - The target element.
   * @param linkText - The link text.
   * @returns The result of handling the click.
   */
  onInternalLinkClick(evt: MouseEvent, targetEl: HTMLElement, linkText: string): unknown;

  /**
   * Handles the internal link drag event.
   *
   * @param evt - The mouse event.
   * @param targetEl - The target element.
   * @param linkText - The link text.
   * @param title - The title.
   * @returns The result of handling the drag.
   */
  onInternalLinkDrag(evt: MouseEvent, targetEl: HTMLElement, linkText: string, title?: string): unknown;

  /**
   * Handles the internal link mouseover event.
   *
   * @param evt - The mouse event.
   * @param targetEl - The target element.
   * @param linkText - The link text.
   * @returns The result of handling the mouseover.
   */
  onInternalLinkMouseover(evt: MouseEvent, targetEl: HTMLElement, linkText: string): unknown;

  /**
   * Handles the internal link right click event.
   *
   * @param evt - The mouse event.
   * @param targetEl - The target element.
   * @param linkText - The link text.
   * @returns The result of handling the right click.
   */
  onInternalLinkRightClick(evt: MouseEvent, targetEl: HTMLElement, linkText: string): unknown;

  /**
   * Handles the tag click event.
   *
   * @param evt - The mouse event.
   * @param targetEl - The target element.
   * @param tag - The tag text.
   * @returns The result of handling the tag click.
   */
  onTagClick(evt: MouseEvent, targetEl: HTMLElement, tag: string): unknown;
}
