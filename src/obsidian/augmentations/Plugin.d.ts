import type { Extension } from '@codemirror/state';

import type { ExtractConstructor } from '../internals/constructors/ExtractConstructor.d.ts';
import type { FormulaFunction } from '../internals/internal-plugins/bases/FormulaFunction.d.ts';

export {};

declare module 'obsidian' {
  /**
   * Base class for all plugins.
   *
   * @since 0.9.7
   */
  interface Plugin extends Component {
    /**
     * The last time the plugin's data was modified.
     *
     * @unofficial
     */
    _lastDataModifiedTime: number;

    /**
     * Whether the plugin was disabled by the user.
     *
     * @unofficial
     */
    _userDisabled: boolean;

    /**
     * The Obsidian app instance.
     *
     * @official
     * @since 0.9.7
     */
    app: App;

    /**
     * The plugin manifest.
     *
     * @official
     * @since 0.9.7
     */
    manifest: PluginManifest;

    /**
     * Debounced handler for config file changes.
     *
     * @unofficial
     */
    onConfigFileChange: Debouncer<[], Promise<void>>;

    /**
     * {@link obsidian#Plugin} settings. Assign loaded data here in {@link onload}. Declare a
     * concrete type on your subclass to type it.
     *
     * @official
     * @since 1.13.0
     */
    settings?: unknown;

    /**
     * The plugin's registered setting tab, if any.
     *
     * @unofficial
     */
    settingTab?: SettingTab;

    /**
     * Internal handler invoked when the plugin's config file changes on disk.
     *
     * @returns A promise that resolves when the config file change is handled.
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<Plugin\>}.
     * @unofficial
     */
    _onConfigFileChange(): Promise<void>;

    /**
     * Register a command globally.
     * Registered commands will be available from the {@link https://obsidian.md/help/plugins/command-palette Command palette}.
     * The command id and name will be automatically prefixed with this plugin's id and name.
     *
     * @param command - The command to register.
     * @returns The command, with its ID and name prefixed.
     * @example
     * ```ts
     * plugin.addCommand({
     *     id: 'foo',
     *     name: 'Foo',
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    addCommand(command: Command): Command;

    /**
     * Adds a ribbon icon to the left bar.
     *
     * @param icon - The icon name to be used. See {@link obsidian#addIcon}.
     * @param title - The title to be displayed in the tooltip.
     * @param callback - The `click` callback.
     * @returns The HTMLElement for the ribbon icon.
     * @example
     * ```ts
     * plugin.addRibbonIcon('dice', 'foo', (evt) => {
     *     console.log('clicked');
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    addRibbonIcon(icon: IconName, title: string, callback: (evt: MouseEvent) => unknown): HTMLElement;

    /**
     * Register a settings tab, which allows users to change settings.
     *
     * @see {@link https://docs.obsidian.md/Plugins/User+interface/Settings#Register+a+settings+tab}.
     * @param settingTab - The setting tab to register.
     * @example
     * ```ts
     * plugin.addSettingTab(mySettingTab);
     * ```
     * @official
     * @since 0.9.7
     */
    addSettingTab(settingTab: PluginSettingTab): void;

    /**
     * Adds a status bar item to the bottom of the app.
     * Not available on mobile.
     *
     * @see {@link https://docs.obsidian.md/Plugins/User+interface/Status+bar}.
     * @returns The HTMLElement for the status bar item.
     * @official
     * @since 0.9.7
     */
    addStatusBarItem(): HTMLElement;

    /**
     * Constructor.
     *
     * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<Plugin\>}.
     *
     * @param app - The Obsidian app instance.
     * @param manifest - The plugin manifest.
     * @returns The plugin instance.
     * @official
     * @deprecated - Added only for typing purposes.
     */
    constructor2__?(app: App, manifest: PluginManifest): this;

    /**
     * Gets the latest modification time across the plugin's files.
     *
     * @returns A promise resolving to the modification time in milliseconds, or `0` if unavailable.
     * @unofficial
     */
    getModifiedTime(): Promise<number>;

    /**
     * Loads the plugin's `styles.css` into the document.
     *
     * @returns A promise that resolves when the styles are loaded.
     * @unofficial
     */
    loadCSS(): Promise<void>;

    /**
     * Load settings data from disk.
     * Data is stored in `data.json` in the plugin folder.
     *
     * @see {@link https://docs.obsidian.md/Plugins/User+interface/Settings}.
     * @returns A promise that resolves to the settings data, or `null` if no data has been saved yet.
     * @official
     * @since 0.9.7
     */
    loadData(): Promise<unknown>;

    /**
     * Called when the `data.json` file is modified on disk externally from Obsidian.
     * This usually means that a Sync service or external program has modified
     * the plugin settings.
     *
     * Implement this method to reload plugin settings when they have changed externally.
     *
     * @returns The result is discarded. The result is discarded. Usually it's `void` or `Promise<void>`.
     * @official
     * @since 1.5.7
     */
    onExternalSettingsChange?(): unknown;

    /**
     * Called when the plugin is loaded.
     *
     * @returns A promise that resolves when the plugin is loaded, or nothing.
     * @official
     * @since 0.9.7
     */
    onload(): Promise<void> | void;

    /**
     * Perform any initial setup code. The user has explicitly interacted with the plugin,
     * so it's safe to engage with the user. If your plugin registers a custom view,
     * you can open it here.
     *
     * @official
     * @since 1.7.2
     */
    onUserEnable(): void;

    /**
     * Register a Base view handler that can be used to render data from property queries.
     *
     * @param viewId - The id of the view to register.
     * @param registration - The registration of the view to register.
     * @returns `false` if bases are not enabled in this vault.
     * @official
     * @since 1.10.0
     */
    registerBasesView(viewId: string, registration: BasesViewRegistration): boolean;

    /**
     * Register a CLI handler to handle a command from the CLI.
     * {@link obsidian#Command} IDs must be globally unique. Attempting to register a command that is already registered will throw an Error.
     *
     * Use the format `<plugin-id>` for your default command, and `<plugin-id>:<action>` for sub-commands and actions.
     *
     * @param command - The command ID that will be used. Use alphanumeric characters without spaces.
     * @param description - The description text to provide in the help command, and in auto-completion prompts.
     * @param flags - {@link obsidian#Command} line flags that can be passed in.
     * @param handler - The callback handler to handle a CLI invocation.
     * @official
     * @since 1.12.2
     */
    registerCliHandler(command: string, description: string, flags: CliFlags | null, handler: CliHandler): void;

    /**
     * Registers a legacy CodeMirror 5 callback. No-op in current Obsidian versions.
     *
     * @param callback - The CodeMirror 5 registration callback.
     * @unofficial
     */
    registerCodeMirror(callback: unknown): void;

    /**
     * Registers a CodeMirror 6 extension.
     * To reconfigure cm6 extensions for a plugin on the fly, an array should be passed in, and modified dynamically.
     * Once this array is modified, calling {@link obsidian#Workspace.updateOptions} will apply the changes.
     *
     * @param extension - must be a CodeMirror 6 {@link @codemirror/state#Extension}, or an array of Extensions.
     * @example
     * ```ts
     * const myViewPlugin = ViewPlugin.fromClass(MyViewPlugin);
     * const myStateField = StateField.define<DecorationSet>(myStateFieldConfig);
     * plugin.registerEditorExtension([myViewPlugin, myStateField]);
     * ```
     * @official
     * @since 0.12.8
     */
    registerEditorExtension(extension: Extension): void;

    /**
     * Register an {@link obsidian#EditorSuggest} which can provide live suggestions while the user is typing.
     *
     * @param editorSuggest - The editor suggest to register.
     * @example
     * ```ts
     * plugin.registerEditorSuggest(myEditorSuggest);
     * ```
     * @official
     * @since 0.12.7
     */
    registerEditorSuggest(editorSuggest: EditorSuggest<unknown>): void;

    /**
     * Register a set of extensions for a view type.
     *
     * @param extensions - The file extensions to register, without the leading dot.
     * @param viewType - The view type to open these files in.
     * @example
     * ```ts
     * plugin.registerExtensions(['foo', 'bar'], 'baz');
     * ```
     * @official
     * @since 0.9.7
     */
    registerExtensions(extensions: string[], viewType: string): void;

    /**
     * Registers a global Bases formula function, such as `now()`, unregistered automatically on unload.
     * A function registered under the name of an existing one replaces it, and unloading removes the name.
     *
     * @param func - The function to register.
     * @unofficial
     */
    registerGlobalFunc(func: FormulaFunction): void;

    /**
     * Registers a view with the 'Page preview' core plugin as an emitter of the 'hover-link' event.
     *
     * @param id - The ID of the hover link source, usually the plugin ID.
     * @param info - How the source is shown in the 'Page preview' plugin settings.
     * @example
     * ```ts
     * plugin.registerHoverLinkSource('foo', {
     *     display: 'bar',
     *     defaultMod: true,
     * });
     * ```
     * @official
     * @since 1.1.0
     */
    registerHoverLinkSource(id: string, info: HoverLinkSource): void;

    /**
     * Registers a Bases formula function for a value type, such as the `contains()` of a string, unregistered automatically on unload.
     * The function is also found on every subclass of `type`, and its first parameter is the value it is called on.
     *
     * @param type - The value class to register the function for, such as `StringValue`.
     * @param func - The function to register.
     * @unofficial
     */
    registerInstanceFunc(type: Constructor<Value>, func: FormulaFunction): void;

    /**
     * Register a special post processor that handles fenced code given a language and a handler.
     * This special post processor takes care of removing the `<pre><code>` and create a `<div>` that
     * will be passed to the handler, and is expected to be filled with custom elements.
     *
     * @see {@link https://docs.obsidian.md/Plugins/Editor/Markdown+post+processing#Post-process+Markdown+code+blocks}.
     * @param language - The language of the code block to register.
     * @param handler - Renders the code block, given its source, the element to render into, and the context.
     * @param sortOrder - The sort order of the post processor.
     * @returns The code block processor.
     * @example
     * ```ts
     * plugin.registerMarkdownCodeBlockProcessor('foo', (source, el, ctx) => {
     *     el.createEl('strong');
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    registerMarkdownCodeBlockProcessor(
      language: string,
      handler: (source: string, el: HTMLElement, ctx: MarkdownPostProcessorContext) => Promise<unknown> | void,
      sortOrder?: number
    ): MarkdownPostProcessor;

    /**
     * Registers a post processor, to change how the document looks in reading mode.
     *
     * @see {@link https://docs.obsidian.md/Plugins/Editor/Markdown+post+processing}.
     * @param postProcessor - The post processor to register.
     * @param sortOrder - The sort order of the post processor.
     * @returns The post processor.
     * @example
     * ```ts
     * plugin.registerMarkdownPostProcessor((el, ctx) => {
     *     el.createEl('strong');
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    registerMarkdownPostProcessor(postProcessor: MarkdownPostProcessor, sortOrder?: number): MarkdownPostProcessor;

    /**
     * Register a handler for obsidian:// URLs.
     *
     * @param action - the action string. For example, 'open' corresponds to `obsidian://open`.
     * @param handler - the callback to trigger. A key-value pair that is decoded from the query will be passed in.
     *                  For example, `obsidian://open?key=value` would generate `{'action': 'open', 'key': 'value'}`.
     * @example
     * ```ts
     * plugin.registerObsidianProtocolHandler('foo', (params) => {
     *     console.log(params);
     * });
     * ```
     * @official
     * @since 0.11.0
     */
    registerObsidianProtocolHandler(action: string, handler: ObsidianProtocolHandler): void;

    /**
     * Assigns a property type until unload.
     * If another plugin already registered the property, its type is used until that plugin unloads.
     *
     * @param name - The property name, matched case-insensitively.
     * @param type - The ID of a registered property type, such as `text`, `number` or `date`.
     * @example
     * ```ts
     * plugin.registerPropertyType('foo', 'date');
     * ```
     * @official
     */
    registerPropertyType(name: string, type: string): void;

    /**
     * Register a custom view.
     *
     * @param type - The type of the view to register.
     * @param viewCreator - A function that creates the view for a given leaf.
     * @example
     * ```ts
     * plugin.registerView('my-view', (leaf) => {
     *     return new MyView(leaf);
     * });
     * ```
     * @official
     * @since 0.9.7
     */
    registerView(type: string, viewCreator: ViewCreator): void;

    /**
     * Manually remove a command from the list of global commands.
     * This should not be needed unless your plugin registers commands dynamically.
     *
     * @param commandId - The ID you passed to {@link Plugin.addCommand}, without the plugin ID prefix.
     * @example
     * ```ts
     * plugin.removeCommand('foo');
     * ```
     * @official
     * @since 1.7.2
     */
    removeCommand(commandId: string): void;

    /**
     * Write settings data to disk.
     * Data is stored in `data.json` in the plugin folder.
     *
     * @see {@link https://docs.obsidian.md/Plugins/User+interface/Settings}.
     * @param data - The settings data to save.
     * @returns The promise that resolves when the data is saved.
     * @example
     * ```ts
     * await plugin.saveData({ foo: 'bar' });
     * ```
     * @official
     * @since 0.9.7
     */
    saveData(data: unknown): Promise<void>;
  }
}
