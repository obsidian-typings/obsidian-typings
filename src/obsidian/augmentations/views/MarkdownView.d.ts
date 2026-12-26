import type { ViewType } from '../../implementations/constants/ViewType.d.ts';
import type { getMarkdownViewConstructor } from '../../implementations/constructors/augmentations/views/getMarkdownViewConstructor.d.ts';
import type { ClickableToken } from '../../internals/ClickableToken.d.ts';
import type { InlineTitleHistory } from '../../internals/InlineTitleHistory.d.ts';
import type { BacklinkComponent } from '../../internals/internal-plugins/backlink/BacklinkComponent.d.ts';
import type { LiteralStringUnion } from '../../internals/LiteralStringUnion.d.ts';
import type { MarkdownViewEphemeralState } from '../../internals/MarkdownViewEphemeralState.d.ts';
import type { MarkdownViewModes } from '../../internals/MarkdownViewModes.d.ts';
import type { MarkdownViewSetViewOptions } from '../../internals/MarkdownViewSetViewOptions.d.ts';
import type { MarkdownViewSourceMode } from '../../internals/MarkdownViewSourceMode.d.ts';
import type { MarkdownViewState } from '../../internals/MarkdownViewState.d.ts';
import type { MetadataEditor } from '../../internals/MetadataEditor.d.ts';
import type { PropertiesDisplay } from '../../internals/PropertiesDisplay.d.ts';

export {};

declare module 'obsidian' {
  /**
   * A view for markdown files.
   */
  interface MarkdownView extends TextFileView {
    /**
     * Backlinks component.
     *
     * @unofficial
     */
    backlinks: BacklinkComponent | null;

    /**
     * The embedded backlinks element for the current file.
     *
     * @unofficial
     */
    backlinksEl: HTMLElement;

    /**
     * The current mode of the markdown view.
     *
     * @official
     */
    currentMode: MarkdownSubView;

    /**
     * {@link obsidian#Editor} component of the view.
     *
     * @unofficial
     */
    editMode: MarkdownEditView;

    /**
     * The editor of the markdown view.
     *
     * @official
     */
    editor: Editor;

    /**
     * The hover popover of the markdown view.
     *
     * @official
     */
    hoverPopover: HoverPopover | null;

    /**
     * The scope the view is created with, which {@link MarkdownView.replaceScope} restores.
     *
     * @unofficial
     */
    initialScope: Scope;

    /**
     * Editable title element of the view.
     *
     * @unofficial
     */
    inlineTitleEl: HTMLElement;

    /**
     * Frontmatter editor of the editor.
     *
     * @unofficial
     */
    metadataEditor: MetadataEditor;

    /**
     * Button for switching between different modes of the view.
     *
     * @unofficial
     */
    modeButtonEl: HTMLAnchorElement;

    /**
     * The registered modes of the view.
     *
     * @unofficial
     */
    modes: MarkdownViewModes;

    /**
     * The preview mode of the markdown view.
     *
     * @official
     */
    previewMode: MarkdownPreviewView;

    /**
     * How this view shows the properties. `null` follows the app setting.
     *
     * @unofficial
     */
    propertiesDisplay: null | PropertiesDisplay;

    /**
     * File frontmatter as a raw string.
     *
     * @unofficial
     */
    rawFrontmatter: string;

    /**
     * Current scroll position of the editor.
     *
     * @unofficial
     */
    scroll: null | number;

    /**
     * Whether to show backlinks in the editor. `null` follows the setting of the backlinks plugin.
     *
     * @unofficial
     */
    showBacklinks: boolean | null;

    /**
     * Whether this view shows the inline title. `null` follows the app setting.
     *
     * @unofficial
     */
    showInlineTitle: boolean | null;

    /**
     * The CM5 source mode editor component.
     *
     * @deprecated - CM5 {@link obsidian#Editor}
     * @unofficial
     */
    sourceMode: MarkdownViewSourceMode;

    /**
     * Undo history of the inline title.
     *
     * @unofficial
     */
    titleHistory: InlineTitleHistory;

    /**
     * Check whether the view is in source mode.
     *
     * @returns Whether it is.
     * @unofficial
     */
    _isSourceView(): boolean;

    /**
     * Switch the view.
     *
     * @param view - The view to switch to.
     * @param options - The options.
     * @returns A promise that resolves when the view has been switched.
     * @unofficial
     */
    _setView(view: 'edit' | 'read' | 'source', options?: MarkdownViewSetViewOptions): Promise<void>;

    /**
     * Switch between source mode and live preview.
     *
     * @param options - The options.
     * @returns A promise that resolves when the view has been switched.
     * @unofficial
     */
    _toggleSourceView(options?: MarkdownViewSetViewOptions): Promise<void>;

    /**
     * Whether the editor can render properties according to the current mode and config.
     *
     * @returns Whether properties can be shown.
     * To get the constructor instance, use {@link getMarkdownViewConstructor} from `obsidian-typings/implementations`.
     * @unofficial
     */
    canShowProperties(): boolean;

    /**
     * Whether the editor can toggle backlinks according to current mode.
     *
     * @returns Whether backlinks can be toggled.
     * @unofficial
     */
    canToggleBacklinks(): boolean;

    /**
     * Clear the view data of the markdown view.
     *
     * @official
     */
    clear(): void;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getMarkdownViewConstructor} from `obsidian-typings/implementations`.
     *
     * @param leaf - The workspace leaf to attach the markdown view to.
     * @returns The markdown view instance.
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor2__?(leaf: WorkspaceLeaf): this;

    /**
     * The associated file.
     *
     * @returns The associated file or `null`.
     * @example
     * ```ts
     * console.log(markdownFileInfo.file);
     * ```
     * @official
     * @deprecated - Added only for typing purposes. Use {@link file} instead.
     */
    file__?(): null | TFile;

    /**
     * Focuses the editor at its start, or the preview when no editor is available.
     *
     * @unofficial
     */
    focusAfterMetadata(): void;

    /**
     * Focuses the inline title when it is visible.
     *
     * @unofficial
     */
    focusBeforeMetadata(): void;

    /**
     * Get the setting of the backlinks plugin that shows backlinks in the document.
     *
     * @returns Whether it is on. `false` when the plugin is disabled.
     * @unofficial
     */
    getBacklinkSetting(): boolean;

    /**
     * Get whether this view shows backlinks: its own setting, or that of the backlinks plugin.
     *
     * @returns Whether it does.
     * @unofficial
     */
    getBacklinksShown(): boolean;

    /**
     * Gets the ephemeral (non-persistent) state of the editor.
     *
     * @returns The ephemeral state.
     * @unofficial
     */
    getEphemeralState(): MarkdownViewEphemeralState;

    /**
     * Get the file attached to the view.
     *
     * @returns The file or `null`.
     * @unofficial
     */
    getFile(): null | TFile;

    /**
     * Get the hover source of the editor.
     *
     * @returns The hover source string.
     * @unofficial
     */
    getHoverSource(): string;

    /**
     * Get whether this view shows the inline title: its own setting, or that of the app.
     *
     * @returns Whether it does.
     * @unofficial
     */
    getInlineTitleShown(): boolean;

    /**
     * Get the current mode of the markdown view.
     *
     * It returns `'source'` for Live Preview as well as for Source mode, because both are the editing mode.
     * To tell them apart, read `source` from {@link MarkdownView.getState}: it is `true` in Source mode
     * and `false` in Live Preview.
     *
     * @returns A string representing the current mode.
     * @official
     */
    getMode(): MarkdownViewModeType;

    /**
     * Get how the properties are shown.
     *
     * @returns How they are shown.
     * @unofficial
     */
    getPropertiesDisplay(): PropertiesDisplay;

    /**
     * Get selection of current mode.
     *
     * @returns The selected text.
     * @unofficial
     */
    getSelection(): string;

    /**
     * Get the state of the markdown view.
     *
     * @returns The state of the markdown view.
     * @official - narrowed the return type to the fields `MarkdownView` writes.
     */
    getState(): MarkdownViewState;

    /**
     * Get the view data of the markdown view.
     *
     * @returns A string representing the view data.
     * @official
     */
    getViewData(): string;

    /**
     * Get the view type of the markdown view.
     *
     * @returns A string representing the view type.
     * @official - widened the return type to an open literal union so `MarkdownView` subclasses may override
     * `getViewType()` with a custom view type, while `{@link ViewType.Markdown}` stays visible for autocomplete.
     */
    getViewType(): LiteralStringUnion<typeof ViewType.Markdown>;

    /**
     * Keep the scroll position of the current mode when the width of the view changes.
     *
     * @unofficial
     */
    keepScrollAsWidthChanges(): void;

    /**
     * Validate correctness of frontmatter and update metadata editor.
     *
     * @param data - The file data containing frontmatter.
     * @unofficial
     */
    loadFrontmatter(data: string): void;

    /**
     * Whether the metadata editor has focus.
     *
     * @returns Whether the metadata editor is focused.
     * @unofficial
     */
    metadataHasFocus(): boolean;

    /**
     * Drop the backlinks setting of this view after the setting of the backlinks plugin changed.
     *
     * @unofficial
     */
    onBacklinkInDocumentChange(): void;

    /**
     * Handles an app config change relevant to the view (e.g. spellcheck).
     *
     * @param configKey - The config key that changed.
     * @unofficial
     */
    onConfigChanged(configKey: string): void;

    /**
     * On app css change, update source mode editor.
     *
     * @unofficial
     */
    onCssChange(): void;

    /**
     * Update editor on external data change (from sync plugin).
     *
     * @param file - The file that changed.
     * @param data - The new file data.
     * @unofficial
     */
    onExternalDataChange(file: TFile, data: string): void;

    /**
     * On blur of inline title, save new filename.
     *
     * @returns A promise that resolves when the new filename is saved.
     * @unofficial
     */
    onInlineTitleBlur(): Promise<void>;

    /**
     * On data change of editor, update internal data and metadata editor.
     *
     * @unofficial
     */
    onInternalDataChange(): void;

    /**
     * On loading markdown view, register resize, css-change and quick-preview events.
     *
     * @unofficial
     */
    onload(): void;

    /**
     * On fold of markdown in source editor, save fold info to fold manager.
     *
     * @unofficial
     */
    onMarkdownFold(): void;

    /**
     * On mod click, opens editor of opposite mode in split view to right.
     *
     * @param $event - The keyboard or mouse event.
     * @returns A promise that resolves when the view is switched.
     * @unofficial
     */
    onSwitchView($event: KeyboardEvent | MouseEvent): Promise<void>;

    /**
     * Add the menu items of the viewport.
     *
     * @param menu - The menu.
     * @param mode - The mode of the view.
     * @unofficial
     */
    onViewportMenu(menu: Menu, mode: MarkdownViewModeType): void;

    /**
     * The path of the file shown in the view.
     *
     * @returns The file path.
     * @unofficial
     */
    get path(): string;

    /**
     * Opens PDF modal for exporting PDF of the current file.
     *
     * @unofficial
     */
    printToPdf(): void;

    /**
     * Redo action of source mode editor.
     *
     * @unofficial
     */
    redo(): void;

    /**
     * Register editor mode component to view.
     *
     * @param mode - The markdown subview mode to register.
     * @returns The registered mode.
     * @unofficial
     */
    registerMode(mode: MarkdownSubView): MarkdownSubView;

    /**
     * Replaces the active scope, falling back to the initial scope when `null` is given.
     *
     * @param scope - The scope to set, or `null` to restore the initial scope.
     * @unofficial
     */
    replaceScope(scope: null | Scope): void;

    /**
     * Save the frontmatter of the file.
     *
     * @param properties - The frontmatter properties to save.
     * @unofficial
     */
    saveFrontmatter(properties: Record<string, unknown>): void;

    /**
     * Set the ephemeral state of the markdown view.
     *
     * Resolves `subpath` to a line in the file, then passes the state on to the current mode.
     *
     * @param state - The ephemeral state to apply.
     * @official - narrowed the parameter type to the fields `MarkdownView` reads.
     */
    setEphemeralState(state: Partial<MarkdownViewEphemeralState>): void;

    /**
     * Set the mode of the editor.
     *
     * @param component - The markdown subview mode to set.
     * @returns A promise that resolves when the mode is set.
     * @unofficial
     */
    setMode(component: MarkdownSubView): Promise<void>;

    /**
     * Set the view data of the markdown view.
     *
     * @param data - The view data.
     * @param clear - Whether to clear the view data before setting it.
     * @example
     * ```ts
     * markdownView.setViewData('**foo** bar', true);
     * ```
     * @official
     */
    setViewData(data: string, clear: boolean): void;

    /**
     * Show the search bar in the current mode.
     *
     * @param replace - Whether to also show the replace field.
     * @example
     * ```ts
     * markdownView.showSearch(true);
     * ```
     * @official
     */
    showSearch(replace?: boolean): void;

    /**
     * Switch the leaf to source mode and focus the editor after the properties, used by the "Show source" button of invalid properties.
     *
     * @unofficial
     */
    showSource(): void;

    /**
     * Syncs the current scroll position and triggers the markdown-scroll event.
     *
     * @unofficial
     */
    syncScroll(): void;

    /**
     * Toggle backlinks on editor.
     *
     * @returns A promise that resolves when backlinks are toggled.
     * @unofficial
     */
    toggleBacklinks(): Promise<void>;

    /**
     * Show or hide the inline title in this view.
     *
     * @returns A promise that resolves when the view has been updated.
     * @unofficial
     */
    toggleInlineTitle(): Promise<void>;

    /**
     * Toggle between source and preview mode.
     *
     * @unofficial
     */
    toggleMode(): void;

    /**
     * Show or hide the properties in this view.
     *
     * @returns A promise that resolves when the view has been updated.
     * @unofficial
     */
    toggleProperties(): Promise<void>;

    /**
     * Execute functionality of token (open external link, open internal link in leaf, ...).
     *
     * An `external-ref-link`, `blockid` or `footref` token does nothing here.
     *
     * @param token - The token to trigger.
     * @param newLeaf - Whether to open an internal link in a new leaf, or the kind of leaf to open it in.
     * @unofficial
     */
    triggerClickableToken(token: ClickableToken, newLeaf: boolean | PaneType): void;

    /**
     * Undo action of source mode editor.
     *
     * @unofficial
     */
    undo(): void;

    /**
     * Update the backlinks component for new file.
     *
     * @unofficial
     */
    updateBacklinks(): void;

    /**
     * Update reading/source view action buttons of modeButtonEl with current mode.
     *
     * @unofficial
     */
    updateButtons(): void;

    /**
     * Show or hide the inline title, as {@link MarkdownView.getInlineTitleShown} says.
     *
     * @unofficial
     */
    updateInlineTitleDisplay(): void;

    /**
     * Update options of the editors from settings.
     *
     * @unofficial
     */
    updateOptions(): void;

    /**
     * Apply a change of how the properties are shown.
     *
     * @unofficial
     */
    updatePropertiesDisplay(): void;

    /**
     * Hide/render backlinks component.
     *
     * @unofficial
     */
    updateShowBacklinks(): void;
  }

  namespace MarkdownView {
    /**
     * The view type of the Markdown view, `markdown`.
     *
     * @unofficial
     */
    const VIEW_TYPE: 'markdown';

    /**
     * Clear what saved views set for the inline title, the properties and the backlinks whenever the matching setting changes.
     *
     * @param app - The app.
     * @unofficial
     */
    function registerSavedStateReset(app: App): void;
  }
}
