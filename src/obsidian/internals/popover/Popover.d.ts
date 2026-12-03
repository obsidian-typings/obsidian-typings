import type { Scope } from 'obsidian';

import type { PopoverDismiss } from './PopoverDismiss.d.ts';
import type { PopoverHideReason } from './PopoverHideReason.d.ts';
import type { PopoverPosition } from './PopoverPosition.d.ts';

/**
 * An element shown next to an anchor, such as a suggestion list, a hover popover or a date picker.
 *
 * @public
 * @unofficial
 */
export interface Popover {
  /** Removes the listeners when the popover is hidden. */
  abortController: AbortController | null;

  /** The anchor. The popover is hidden when it goes away. */
  anchorEl: HTMLElement | null;

  /** The element of the popover. */
  containerEl: HTMLDivElement;

  /** What hides the popover. */
  dismiss: PopoverDismiss;

  /** How the popover is placed. */
  position: PopoverPosition;

  /** The element the popover is placed next to. */
  positionEl: HTMLElement | null;

  /** The scope that is active while the popover is shown. */
  scope: null | Scope;

  /** Whether the popover is shown. */
  shown: boolean;

  /** Stops watching the anchor. */
  stopWatchingAnchor: (() => void) | null;

  /**
   * Attach the popover.
   *
   * @param parentEl - The element to attach it to.
   */
  attach(parentEl: HTMLElement): void;

  /** Detach the popover. */
  detach(): void;

  /**
   * Hide the popover.
   *
   * @param reason - Why it is hidden.
   */
  hide(reason?: PopoverHideReason): void;

  /**
   * Called when the popover is hidden.
   *
   * @param reason - Why it was hidden.
   */
  hideCb?(reason: PopoverHideReason): void;

  /**
   * Check whether the popover is shown.
   *
   * @returns Whether it is.
   */
  isShown(): boolean;

  /**
   * Set the callback for hiding.
   *
   * @param callback - The callback.
   * @returns The popover.
   */
  onHide(callback: (reason: PopoverHideReason) => void): this;

  /**
   * Set the callback for showing.
   *
   * @param callback - The callback.
   * @returns The popover.
   */
  onShow(callback: () => void): this;

  /**
   * Place the popover again.
   *
   * @param rect - The rectangle to place it next to.
   */
  reposition(rect?: DOMRect): void;

  /**
   * Set the anchor.
   *
   * @param anchorEl - The anchor.
   * @returns The popover.
   */
  setAnchor(anchorEl: HTMLElement | null): this;

  /**
   * Set what hides the popover.
   *
   * @param dismiss - What hides it.
   * @returns The popover.
   */
  setDismiss(dismiss: PopoverDismiss): this;

  /**
   * Set how the popover is attached and detached.
   *
   * @param attach - Attaches it.
   * @param detach - Detaches it.
   * @returns The popover.
   */
  setDom(attach: (parentEl: HTMLElement) => void, detach: () => void): this;

  /**
   * Set how the popover is placed.
   *
   * @param position - How it is placed.
   * @returns The popover.
   */
  setPosition(position: PopoverPosition): this;

  /**
   * Show the popover.
   *
   * @param doc - The document to show it in.
   * @returns The popover.
   */
  show(doc?: Document): this;

  /**
   * Show the popover next to an element.
   *
   * @param anchorEl - The anchor.
   * @param positionEl - The element to place it next to. Defaults to the anchor.
   * @returns The popover.
   */
  showAtElement(anchorEl: HTMLElement, positionEl?: HTMLElement): this;

  /** Called when the popover is shown. */
  showCb?(): void;

  /** Watch the anchor, to hide the popover when it goes away. */
  watchAnchor(): void;
}
