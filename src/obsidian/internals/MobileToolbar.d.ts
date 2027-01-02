import type { EditorView } from '@codemirror/view';
import type {
  App,
  Command,
  Debouncer,
  Editor,
  IconName,
  MarkdownView,
  MenuPositionDef
} from 'obsidian';

import type { ControlButton } from './controls/ControlButton.d.ts';
import type { ControlButtonGroup } from './controls/ControlButtonGroup.d.ts';
import type { ControlButtonMenu } from './controls/ControlButtonMenu.d.ts';
import type { ControlButtonOptions } from './controls/ControlButtonOptions.d.ts';
import type { MobileCustomKeyboard } from './mobile-toolbar/MobileCustomKeyboard.d.ts';
import type { MobileToolbarButtons } from './mobile-toolbar/MobileToolbarButtons.d.ts';
import type { MobileToolbarCommandButtonOptions } from './mobile-toolbar/MobileToolbarCommandButtonOptions.d.ts';
import type { MobileToolbarContextualKind } from './mobile-toolbar/MobileToolbarContextualKind.d.ts';
import type { MobileToolbarContextualOptions } from './mobile-toolbar/MobileToolbarContextualOptions.d.ts';
import type { MobileToolbarEditorContext } from './mobile-toolbar/MobileToolbarEditorContext.d.ts';
import type { MobileToolbarLayout } from './mobile-toolbar/MobileToolbarLayout.d.ts';
import type { MobileToolbarMenu } from './mobile-toolbar/MobileToolbarMenu.d.ts';
import type { MobileToolbarMenuItem } from './mobile-toolbar/MobileToolbarMenuItem.d.ts';
import type { MobileToolbarNoteScroller } from './mobile-toolbar/MobileToolbarNoteScroller.d.ts';

/**
 * Toolbar component displayed above the keyboard on mobile.
 *
 * @public
 * @unofficial
 */
export interface MobileToolbar {
  /** Reference to the app. */
  app: App;

  /** The buttons of {@link MobileToolbar.barEl}, or `null` until the toolbar is compiled. */
  bar: MobileToolbarButtons | null;

  /** The element that holds the buttons in the mobile app. It is `null` when the desktop app emulates a mobile device. */
  barEl: HTMLDivElement | null;

  /** The button whose list is open, or `null`. */
  barListButton: ControlButton | null;

  /** The element of the list above the toolbar, or `null` until one is opened. */
  barListEl: HTMLDivElement | null;

  /** The buttons of the toolbar. */
  buttons: ControlButtonGroup;

  /** Closes the open list on a tap outside it, or `null`. */
  closeBarListOnTap: ((evt: PointerEvent) => void) | null;

  /** The element that holds the options. */
  containerEl: HTMLDivElement;

  /** The buttons that the user chose for each place the cursor can be in. */
  contextualOptions: MobileToolbarContextualOptions;

  /** Whether the toolbar is over the note. */
  readonly coversNote: boolean;

  /** Whether the soft keyboard is open. */
  hasKeyboardVisible: boolean;

  /** Whether the app shares the screen with another one, on Android. */
  isMultiWindowMode: boolean;

  /** Whether the end of the selection is close to the toolbar. */
  isSelectingNearToolbar: boolean;

  /** Whether the toolbar is shown. */
  isVisible: boolean;

  /** The keyboard with formatting and block commands, or `null` outside the mobile app. */
  keyboard: MobileCustomKeyboard | null;

  /** The height of the soft keyboard and of the toolbar, in pixels. */
  readonly keyboardAndToolbarHeight: number;

  /** The button that closes the keyboard, or `null` outside the mobile app. */
  keyboardButton: ControlButton | null;

  /** The height of the soft keyboard, in pixels. */
  readonly keyboardHeight: number;

  /** When the soft keyboard last started to open, in milliseconds since the epoch. */
  keyboardRiseTime: number;

  /** The commands the toolbar was last compiled from. An id stands for a missing command, and `null` separates the lists. */
  lastCommandInputs: (Command | null | string)[];

  /** The last known height of the soft keyboard, in pixels. */
  lastKeyboardHeight: number;

  /** How the toolbar is laid out, or `null` while it is hidden. */
  layout: MobileToolbarLayout | null;

  /** The commands of the `mobileToolbarCommands` setting, by button. */
  optionCommands: Map<ControlButton, Command>;

  /** The element around the list of options. */
  optionsContainerListEl: HTMLDivElement;

  /** The element that holds the buttons of {@link MobileToolbar.optionCommands}. It is not in the document in the mobile app. */
  optionsListEl: HTMLDivElement;

  /** Debounced {@link MobileToolbar.updateActiveStyles}. */
  requestActiveStyles: Debouncer<[], void>;

  /** Debounced {@link MobileToolbar.compileToolbar}. */
  requestCompileToolbar: Debouncer<[], void>;

  /** The element that scrolls the note under the toolbar, or `null`. */
  scrollerEl: HTMLElement | null;

  /** The element that makes room for the toolbar below the workspace. */
  spacerEl: HTMLDivElement;

  /** Debounced function that shows, hides or updates the toolbar, depending on what has the focus. */
  update: Debouncer<[], void>;

  /** The element of the toolbar. */
  wrapperEl: HTMLDivElement;

  /** Slide the toolbar to the new height of the soft keyboard. */
  animateToKeyboardHeight(): void;

  /**
   * Close the open list.
   *
   * @param shouldFocusEditor - Whether to focus the editor when the list had the focus. Defaults to `true`.
   */
  closeBarList(shouldFocusEditor?: boolean): void;

  /**
   * Close the open list on a tap outside it.
   *
   * @param target - What was tapped.
   */
  closeBarListFor(target: EventTarget | null): void;

  /**
   * Create a button that runs a command.
   *
   * @param id - The id of the command.
   * @param options - The options.
   * @returns The button and the command, or `null` when there is no such command.
   */
  commandButton(id: string, options?: MobileToolbarCommandButtonOptions): [button: ControlButton, command: Command] | null;

  /** Create the buttons again if the commands have changed. */
  compileToolbar(): void;

  /**
   * Create the menu of a button that attaches a file.
   *
   * @param button - The button.
   * @returns The menu.
   */
  createAttachMenu(button: ControlButton): ControlButtonMenu;

  /**
   * Create the buttons of {@link MobileToolbar.barEl}.
   *
   * @returns The buttons, or `null` outside the mobile app.
   */
  createBar(): MobileToolbarButtons | null;

  /**
   * Create a button.
   *
   * @param title - The title.
   * @param icon - The icon.
   * @param onClick - Called when the button is clicked.
   * @param options - The options.
   * @returns The button.
   */
  createBarButton(title: string, icon: IconName, onClick?: ($event?: MouseEvent) => unknown, options?: ControlButtonOptions): ControlButton;

  /**
   * Get the field of the inline title or of the properties that has the focus.
   *
   * @returns The field, or `null`. It is `null` without the native mobile interface.
   */
  getNoteHeaderField(): HTMLElement | null;

  /**
   * Get the element that scrolls the note under the toolbar.
   *
   * @returns The element, or `null` when the toolbar does not cover the note.
   */
  getNoteScroller(): MobileToolbarNoteScroller | null;

  /**
   * Get the view whose inline title has the focus.
   *
   * @returns The view, or `null`.
   */
  getNoteTitleView(): MarkdownView | null;

  /**
   * Get how much of the bottom of an element is covered.
   *
   * @param el - The element that scrolls.
   * @returns The height in pixels, with the padding of autoscroll.
   */
  getScrollMargin(el: HTMLElement): number;

  /**
   * Get the editor the toolbar works on.
   *
   * @param context - What the commands apply to. Defaults to the active editor.
   * @returns The editor, or `undefined` in reading view, in the properties and while the toolbar is hidden.
   */
  getToolbarEditor(context?: MobileToolbarEditorContext | null): Editor | undefined;

  /**
   * Check whether a list of the toolbar has the focus.
   *
   * @returns Whether one does.
   */
  hasFocusedList(): boolean;

  /** Hide the toolbar and show the navigation bar. */
  hide(): void;

  /**
   * Show the buttons that apply and hide the others.
   *
   * @param isInHeader - Whether the inline title or the properties have the focus.
   * @param isInTitle - Whether the inline title has the focus.
   * @param contextualKind - Where the cursor is. Only the contextual buttons for that place are shown. Defaults to `null`, which shows none.
   */
  layOutBar(isInHeader: boolean, isInTitle: boolean, contextualKind?: MobileToolbarContextualKind | null): void;

  /**
   * Put the buttons the user chose in the toolbar.
   *
   * @param ids - The ids of the buttons, as in the `mobileToolbarButtons` setting.
   */
  rebuildBar(ids: string[]): void;

  /**
   * Set whether the end of the selection is close to the toolbar.
   *
   * @param isSelecting - Whether it is.
   */
  setSelectingNearToolbar(isSelecting: boolean): void;

  /** Show the toolbar and hide the navigation bar. */
  show(): void;

  /**
   * Show the attach menu.
   *
   * @param editor - The editor.
   * @returns Whether the app has one.
   */
  showAttachMenu(editor: Editor): boolean;

  /**
   * Show the menu of a button: as a menu when the native mobile interface is shown, otherwise as a list above the toolbar.
   *
   * @param button - The button.
   * @param items - The items, or a function that returns them.
   * @param position - Where to show the menu.
   * @param searchPlaceholder - The placeholder of the search field of the list. Without it the list has none.
   */
  showToolbarMenu(button: ControlButton, items: (() => MobileToolbarMenu | MobileToolbarMenuItem[]) | MobileToolbarMenu | MobileToolbarMenuItem[], position: MenuPositionDef, searchPlaceholder?: string): void;

  /**
   * Slide an element together with the soft keyboard.
   *
   * @param el - The element.
   * @param offset - The distance to slide from, in pixels.
   * @param elapsed - How long ago the keyboard started to move, in milliseconds. Defaults to `0`.
   */
  slideWithKeyboard(el: HTMLElement, offset: number, elapsed?: number): void;

  /**
   * Open a list above the toolbar, or close it when it is open for the same button.
   *
   * @param button - The button the list belongs to, or `null`.
   * @param items - The items, or a function that returns them.
   * @param searchPlaceholder - The placeholder of the search field. Without it the list has none.
   */
  toggleBarList(button: ControlButton | null, items: (() => MobileToolbarMenuItem[]) | MobileToolbarMenuItem[], searchPlaceholder?: string): void;

  /** Open or close the list of commands. */
  toggleCommandList(): void;

  /**
   * Check whether the end of the selection is close to the toolbar, and lay the toolbar out for it.
   *
   * @param view - The editor view.
   */
  trackSelection(view: EditorView): void;

  /** Update which buttons are active and enabled. */
  updateActiveStyles(): void;

  /**
   * Update the buttons of {@link MobileToolbar.barEl}.
   *
   * @param isInHeader - Whether the inline title or the properties have the focus.
   * @param isInTitle - Whether the inline title has the focus.
   * @param context - What the commands apply to. Defaults to the active editor.
   */
  updateBar(isInHeader?: boolean, isInTitle?: boolean, context?: MobileToolbarEditorContext | null): void;

  /** Lay the toolbar out over the note, or make room for it. */
  updateLayout(): void;
}
