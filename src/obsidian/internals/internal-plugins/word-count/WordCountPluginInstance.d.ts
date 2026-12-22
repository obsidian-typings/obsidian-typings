import type {
  App,
  Debouncer,
  MarkdownFileInfo,
  TFile
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { WordCountPlugin } from './WordCountPlugin.d.ts';

/**
 * Plugin instance for word count, displaying word and character counts in the status bar.
 *
 * @public
 * @unofficial
 */
export interface WordCountPluginInstance extends InternalPluginInstance<WordCountPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /** Number of characters last counted. */
  charCount: number;

  /** Status bar segment showing the character count, or `null` while the plugin is disabled. */
  charEl: HTMLSpanElement | null;

  /**
   * Whether this plugin is enabled by default.
   */
  defaultOn: true;

  /** Element of the mobile file information showing both counts, or `null` until it is registered. */
  mobileInfoEl: HTMLElement | null;

  /**
   * Reference to the word count plugin registration.
   */
  plugin: WordCountPlugin;

  /** Debounced {@link WordCountPluginInstance.countWords}. */
  requestWordCount: Debouncer<[text: string], void>;

  /** Number of words last counted. */
  wordCount: number;

  /** Status bar segment showing the word count, or `null` while the plugin is disabled. */
  wordEl: HTMLSpanElement | null;

  /** Worker that counts the words, or `null` while the plugin is disabled. */
  worker: null | Worker;

  /**
   * Send the text to the worker, or reset the word count when the text is empty.
   *
   * @param text - The text to count.
   */
  countWords(text: string): void;

  /**
   * Count the active file again, and hide the status bar item when that file has no words to count.
   *
   * @returns A promise that resolves when the file is read.
   */
  onFileOpen(): Promise<void>;

  /**
   * Store and display the word count the worker answered with.
   *
   * @param $event - The message of the worker.
   */
  onMessage($event: MessageEvent<number>): void;

  /**
   * Count the unsaved content of the active file.
   *
   * @param file - The changed file.
   * @param data - The new content.
   */
  onQuickPreview(file: TFile, data: string): void;

  /**
   * Count the selected text, or the whole file when nothing is selected.
   *
   * @param evt - The first value of the `editor-selection-change` event. It is not used.
   * @param info - The editor whose selection changed.
   */
  onSelection(evt: unknown, info: MarkdownFileInfo): void;

  /**
   * Update both counts for a text.
   *
   * @param text - The text to count.
   */
  updateCount(text: string): void;

  /** Write both counts into the status bar. */
  updateDisplay(): void;

  /**
   * Write both counts into the mobile file information.
   *
   * @param el - The element to write to from now on. Defaults to the last one given.
   */
  updateMobileFileInfo(el?: HTMLElement): void;
}
