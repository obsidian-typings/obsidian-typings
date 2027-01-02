import type { EditorView } from '@codemirror/view';
import type {
  App,
  Editor,
  TFile
} from 'obsidian';

import type { TableEditor } from '../TableEditor.d.ts';
import type { MobileAttachSheetKind } from './MobileAttachSheetKind.d.ts';
import type { MobileCodeLanguageMenuItems } from './MobileCodeLanguageMenuItems.d.ts';
import type { MobileCodeLanguages } from './MobileCodeLanguages.d.ts';
import type { MobileKeyboardCommandEvent } from './MobileKeyboardCommandEvent.d.ts';
import type { MobileKeyboardMode } from './MobileKeyboardMode.d.ts';
import type { MobileKeyboardPage } from './MobileKeyboardPage.d.ts';
import type { MobileOtherCodeLanguages } from './MobileOtherCodeLanguages.d.ts';
import type { MobilePickedFile } from './MobilePickedFile.d.ts';
import type { MobileSelectAllCursor } from './MobileSelectAllCursor.d.ts';
import type { MobileSelectAllRange } from './MobileSelectAllRange.d.ts';
import type { MobileSelectAllStep } from './MobileSelectAllStep.d.ts';
import type { MobileToolbarMenuItem } from './MobileToolbarMenuItem.d.ts';

/**
 * The keyboard with formatting and block commands that the mobile app shows in place of the system keyboard.
 *
 * @public
 * @unofficial
 */
export interface MobileCustomKeyboard {
  /** Reference to the app. */
  app: App;

  /** Whether the native file picker, scanner or drawing screen is open. */
  attachPickerOpen: boolean;

  /** The native sheet that is open, or `null`. */
  attachSheet: MobileAttachSheetKind | null;

  /** The type of the callout to insert. */
  calloutType: string;

  /** Whether the device can attach a drawing. */
  canDraw: boolean;

  /** Whether the device can scan a document. */
  canScanDocument: boolean;

  /** The language of the code block to insert. */
  codeLanguage: string;

  /** The editors whose system keyboard is controlled. It is filled only on Android. */
  editorViews: Set<EditorView>;

  /** The color to highlight with. It is empty for the default one. */
  highlightColor: string;

  /** Whether a native sheet or picker is open. */
  readonly isAttaching: boolean;

  /** Whether the arrow keys change the selection. */
  isSelecting: boolean;

  /** Whether the editors keep the system keyboard from opening. */
  keepsKeys: boolean;

  /** The state last sent to the native side, serialized. */
  lastState: string;

  /** Whether Prism is being loaded for {@link MobileCustomKeyboard.otherCodeLanguages}. */
  loadingPrism: boolean;

  /** What the keyboard shows. */
  mode: MobileKeyboardMode;

  /** The languages that Prism highlights, or `null` until they are needed. */
  otherCodeLanguages: MobileOtherCodeLanguages | null;

  /** The number of photos picked in the native sheet. */
  pickedPhotoCount: number;

  /** The page of the block commands for the place where the cursor is. */
  secondPage: MobileKeyboardPage;

  /** The last step of the "Select all" key, or `null`. */
  selectAllStep: MobileSelectAllStep | null;

  /**
   * Get the commands that are active in the editor.
   *
   * @param ids - The ids of the commands.
   * @returns The ids of the active ones.
   */
  getActiveCommands(ids: string[]): string[];

  /**
   * Get the items of the attach menu.
   *
   * @returns The items.
   */
  getAttachMenuItems(): MobileToolbarMenuItem[];

  /**
   * Get the texts of a native sheet.
   *
   * @param kind - The sheet.
   * @returns The texts, by key.
   */
  getAttachTitles(kind: MobileAttachSheetKind): Record<string, string>;

  /**
   * Get the items that set the type of the callout the cursor is in.
   *
   * @returns The items.
   */
  getCalloutTypeMenuItems(): MobileToolbarMenuItem[];

  /**
   * Get the languages to offer.
   *
   * @param language - The current language.
   * @param otherLanguages - The names of the other languages.
   * @returns The languages.
   */
  getCodeLanguageItems(language: string, otherLanguages: string[]): MobileCodeLanguages;

  /**
   * Get the items that set the language of the code block the cursor is in.
   *
   * @returns The items.
   */
  getCodeLanguageMenuItems(): MobileCodeLanguageMenuItems;

  /**
   * Get what the "Select all" key does next.
   *
   * @param view - The editor view.
   * @param table - The table the cursor is in.
   * @param linesOnly - Whether the first step selects only the lines of the selection. Defaults to `false`.
   * @returns The range to select, or where to put the cursor.
   */
  getNextSelectAll(view: EditorView, table?: TableEditor, linesOnly?: boolean): MobileSelectAllCursor | MobileSelectAllRange;

  /**
   * Get the languages that Prism highlights, without the common ones. Prism is loaded when it is not there yet.
   *
   * @returns The names. It is empty until Prism has been loaded.
   */
  getOtherCodeLanguages(): string[];

  /**
   * Get the title of the "Select all" key.
   *
   * @param editor - The editor.
   * @returns The title.
   */
  getSelectAllTitle(editor?: Editor): string;

  /**
   * Insert files picked on the native side.
   *
   * @param files - The files.
   * @param editor - The editor. Defaults to the active one.
   * @param sourceFile - The note the files are attached to.
   * @returns A promise that resolves when the files have been inserted.
   */
  insertPickedFiles(files: MobilePickedFile[], editor?: Editor, sourceFile?: TFile): Promise<void>;

  /**
   * Insert a line break, as the return key does.
   *
   * @param editor - The editor.
   */
  insertReturn(editor: Editor): void;

  /**
   * Check whether a command can be run.
   *
   * @param id - The id of the command, or of a key.
   * @param editor - The editor.
   * @returns Whether it can.
   */
  isCommandEnabled(id: string, editor?: Editor): boolean;

  /**
   * Load Prism and update the keyboard.
   *
   * @returns A promise that resolves when the keyboard has been updated.
   */
  loadOtherCodeLanguages(): Promise<void>;

  /** Called when the mode of the keyboard changes. */
  onChange(this: void): void;

  /**
   * Set the type of the callout.
   *
   * @param type - The type.
   * @param shouldInsert - Whether to insert a callout first.
   */
  pickCalloutType(type: string, shouldInsert: boolean): void;

  /**
   * Set the language of the code block. One is inserted when the cursor is not in any.
   *
   * @param language - The language.
   */
  pickCodeLanguage(language: string): void;

  /**
   * Pick files on the native side, or take a photo, and insert them. The iOS app shows a sheet or a picker of its own instead.
   *
   * @param source - Where the files come from.
   * @returns A promise that resolves when the files have been inserted.
   */
  pickNativeFiles(source: 'camera' | 'files' | 'photos'): Promise<void>;

  /** Load Prism, so that the languages are there when the menu opens. */
  preloadCodeLanguages(): void;

  /**
   * Run the handlers of a key, as if it was pressed.
   *
   * @param editor - The editor.
   * @param key - The key, as in `KeyboardEvent.key`.
   * @returns Whether the key was handled.
   */
  pressKey(editor: Editor, key: string): boolean;

  /**
   * Run a key of the custom keyboard.
   *
   * @param $event - The event.
   */
  runKey($event: MobileKeyboardCommandEvent): void;

  /**
   * Open the native document scanner.
   *
   * @returns A promise that resolves when it has closed.
   */
  scanDocument(): Promise<void>;

  /**
   * Keep the system keyboard from opening for an editor, or allow it, as {@link MobileCustomKeyboard.keepsKeys} says.
   *
   * @param view - The editor view.
   */
  setKeyboardPolicy(view: EditorView): void;

  /**
   * Set what the keyboard shows.
   *
   * @param mode - The mode.
   */
  setMode(mode: MobileKeyboardMode): void;

  /**
   * Show a native sheet that attaches pictures.
   *
   * @param kind - The sheet.
   */
  showAttachSheet(kind: MobileAttachSheetKind): void;

  /**
   * Open the native drawing screen.
   *
   * @returns A promise that resolves when it has closed.
   */
  startDrawing(): Promise<void>;

  /**
   * Set what the keyboard shows, or go back to the system keyboard when it shows that already.
   *
   * @param mode - The mode.
   */
  toggle(mode: MobileKeyboardMode): void;

  /**
   * Run the "Select all" key.
   *
   * @param view - The editor view.
   * @param table - The table the cursor is in.
   */
  toggleSelectAll(view: EditorView, table?: TableEditor): void;

  /** Send the state of the keyboard to the native side. */
  update(): void;

  /**
   * Keep the system keyboard from opening on Android while the custom one is shown.
   *
   * @param editor - The editor that has the focus.
   */
  updateAndroidCaret(editor?: Editor): void;
}
