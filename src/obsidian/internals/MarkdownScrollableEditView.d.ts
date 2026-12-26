import type { Extension } from '@codemirror/state';
import type { ViewUpdate } from '@codemirror/view';
import type {
  App,
  Scope
} from 'obsidian';

import type { EditorSearchComponent } from './components/EditorSearchComponent.d.ts';
import type { MarkdownBaseView } from './MarkdownBaseView.d.ts';
import type { MarkdownScrollableEditViewOwner } from './MarkdownScrollableEditViewOwner.d.ts';
import type { PropertiesDisplay } from './PropertiesDisplay.d.ts';

/**
 * Extended markdown editor view with scrolling, search, and CSS class management.
 *
 * @public
 * @unofficial
 */
export interface MarkdownScrollableEditView extends MarkdownBaseView {
  /**
   * List of CSS classes applied to the editor.
   */
  cssClasses: [];

  /**
   * Whether the editor is currently scrolling.
   */
  isScrolling: boolean;

  /**
   * Whether frontmatter at the start of the text is handled as properties, so that it can be folded.
   */
  parseFrontmatter: boolean;

  /**
   * {@link obsidian#Scope} for the search component, if exists.
   */
  scope: Scope | undefined;

  /**
   * Search component for the editor, provides highlight and search functionality.
   */
  search: EditorSearchComponent;

  /**
   * Container for the editor, handles editor size.
   */
  sizerEl: HTMLElement;

  /**
   * Set the scroll count of the editor scrollbar.
   *
   * @param scroll - Scroll position to apply.
   */
  applyScroll(scroll: number): void;

  /**
   * Constructs local (always active) extensions for the editor.
   *
   * @returns Array of CodeMirror extensions.
   * @remark Creates extensions for list indentation, tab indentations.
   */
  buildLocalExtensions(): Extension[];

  /**
   * Constructor.
   *
   * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<MarkdownScrollableEditView\>}.
   *
   * @param app - The app.
   * @param containerEl - The element the editor is created in.
   * @param owner - The controller of the editor view, which the editor notifies on scroll.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor2__?(app: App, containerEl: HTMLElement, owner: MarkdownScrollableEditViewOwner): this;

  /**
   * Focus the editor (and for mobile: render keyboard).
   */
  focus(): void;

  /**
   * Constructs extensions for the editor based on user settings.
   *
   * @returns Array of dynamic CodeMirror extensions.
   * @remark Creates toggleable extensions for showing line numbers, indentation guides,.
   *          folding, brackets pairing and properties rendering.
   */
  getDynamicExtensions(): Extension[];

  /**
   * Get how the properties are shown.
   *
   * @returns How they are shown.
   */
  getPropertiesDisplay(): PropertiesDisplay;

  /**
   * Get the current scroll count of the editor scrollbar.
   *
   * @returns Current scroll position.
   */
  getScroll(): number;

  /**
   * Calls the owner's {@link MarkdownScrollableEditViewOwner.syncScroll} on scroll.
   */
  handleScroll(): void;

  /**
   * Hides the editor (sets display: none).
   */
  hide(): void;

  /**
   * Clear editor cache and refreshes editor on app css change.
   */
  onCssChange(): void;

  /**
   * Update editor size and bottom padding on resize.
   */
  onResize(): void;

  /**
   * Update editor suggest position and invokes handleScroll on scroll.
   */
  onScroll(): void;

  /**
   * Execute functionality on CM editor state update.
   *
   * @param update - The CodeMirror view update.
   * @param changed - Whether the document content changed.
   */
  onUpdate(update: ViewUpdate, changed: boolean): void;

  /**
   * Close editor suggest and removes highlights on click.
   *
   * @param $event - The mouse event.
   */
  onViewClick($event?: MouseEvent): void;

  /**
   * Add classes to the editor, functions as a toggle.
   *
   * @param classes - CSS classes to apply.
   */
  setCssClass(classes: string[]): void;

  /**
   * Reveal the editor (sets display: block).
   */
  show(): void;

  /**
   * Reveal the search (and replace) component.
   *
   * @param replace - Whether to show the replace input.
   */
  showSearch(replace: boolean): void;
}
