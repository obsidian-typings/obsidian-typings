import type {
  App,
  HoverParent
} from 'obsidian';

/**
 * What {@link LinkEventHandlers} work in: the app, and the note that links are relative to.
 *
 * @public
 * @unofficial
 */
export interface LinkEventHandlersContext extends HoverParent {
  /**
   * Obsidian app instance.
   */
  app: App;

  /**
   * The path to calculate relative links from.
   */
  path: string;
}
