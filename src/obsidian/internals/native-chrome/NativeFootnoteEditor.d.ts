import type { MarkdownBaseView } from '../MarkdownBaseView.d.ts';
import type { NativeChromeFootnotePanel } from './NativeChromeFootnotePanel.d.ts';

/**
 * The editor in the native footnote panel.
 *
 * @public
 * @unofficial
 */
export interface NativeFootnoteEditor extends MarkdownBaseView {
  /** The text shown while the footnote is empty. */
  placeholderText: string;

  /**
   * Constructor.
   *
   * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<NativeFootnoteEditor\>}.
   *
   * @param panel - The panel, which controls the editor.
   * @param containerEl - The element the editor is created in.
   * @param placeholderText - The text shown while the footnote is empty.
   * @param onChange - Called with the text when the user changes it.
   * @param onEnter - Called when Enter is pressed.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor3__?(panel: NativeChromeFootnotePanel, containerEl: HTMLElement, placeholderText: string, onChange: (text: string) => void, onEnter: () => void): this;

  /**
   * Called when the user changes the text.
   *
   * @param text - The text.
   */
  onChange(this: void, text: string): void;

  /** Called when Enter is pressed. */
  onEnter(this: void): void;
}
