/**
 * A copy of the HTML of a page, drawn in place of the page while it is not ready.
 *
 * @public
 * @unofficial
 */
export interface PageSnapshot {
  /** The store of the pictures of the embeds, or `null`. */
  files: unknown;

  /** Whether the page has embeds, which the HTML cannot copy. */
  hasEmbeds: boolean;

  /** The HTML of the page. */
  html: string;

  /** The names of the pictures taken of the embeds. */
  pictures: string[];

  /** Resolves once the pictures of the embeds are taken, or `null` when there are none to wait for. */
  ready: null | Promise<void>;

  /** Remove the pictures of the snapshot from the store. */
  release(): void;

  /**
   * Build the element the snapshot is drawn with.
   *
   * @returns The element, or `null` if the HTML holds none.
   */
  toElement(): HTMLElement | null;
}
