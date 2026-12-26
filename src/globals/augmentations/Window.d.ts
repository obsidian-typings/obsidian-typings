import type {
  App,
  moment as momentInstance,
  Notice as NoticeInstance,
  ObsidianProtocolHandler,
  request as requestInstance,
  requestUrl as requestUrlInstance
} from 'obsidian';

import type { CapacitorGlobal } from '../../@capacitor__core/internals/CapacitorGlobal.d.ts';
import type { CapacitorPlatformsGlobal } from '../../@capacitor__core/internals/CapacitorPlatformsGlobal.d.ts';
import type { CodeMirrorAdapterEx } from '../../@codemirror__view/internals/CodeMirrorAdapterEx.d.ts';
import type { VimApi } from '../../@codemirror__view/internals/vim/VimApi.d.ts';
import type { CodeMirrorModule } from '../../codemirror/internals/CodeMirrorModule.d.ts';
import type { DOMPurifyEx } from '../../dompurify/internals/DOMPurifyEx.d.ts';
import type { ElectronWebviewTag } from '../../electron/internals/ElectronWebviewTag.d.ts';
import type { InteropElectronModule as ElectronModule } from '../../electron/interop/InteropElectronModule.d.ts';
import type { I18n } from '../../i18next/internals/I18n.d.ts';
import type { MathJaxEx } from '../../mathjax/internals/MathJaxEx.d.ts';
import type { Mermaid } from '../../mermaid/internals/Mermaid.d.ts';
import type { CapacitorAdapterFs } from '../../obsidian/internals/CapacitorAdapterFs.d.ts';
import type { ExtractConstructor } from '../../obsidian/internals/constructors/ExtractConstructor.d.ts';
import type { ElectronWindow } from '../../obsidian/internals/ElectronWindow.d.ts';
import type { FrameDom } from '../../obsidian/internals/FrameDom.d.ts';
import type { Localization } from '../../obsidian/internals/Localization.d.ts';
import type { PdfJsTestingUtils } from '../../pdfjs-dist/internals/PdfJsTestingUtils.d.ts';
import type { InteropPdfJsModule as PdfJsModule } from '../../pdfjs-dist/interop/InteropPdfJsModule.d.ts';
import type { PeleModule } from '../../pele/internals/PeleModule.d.ts';
import type { InteropPixiModule as PixiModule } from '../../pixi.js/interop/InteropPixiModule.d.ts';
import type { PrismModule } from '../../prismjs/internals/PrismModule.d.ts';
import type { ScryptModule } from '../../scrypt-js/internals/ScryptModule.d.ts';
import type { Database } from '../../web-sql/internals/Database.d.ts';

export {};

declare global {
  /**
   * Augments the built-in {@link Window} interface.
   */
  interface Window extends EventTarget, AnimationFrameProvider, GlobalEventHandlers, WindowEventHandlers, WindowLocalStorage, WindowOrWorkerGlobalScope, WindowSessionStorage {
    /**
     * The actively focused Document object. This is usually the same as `document` but
     * it will be different when using popout windows.
     *
     * @official
     */
    activeDocument: Document;

    /**
     * The actively focused Window object. This is usually the same as `window` but
     * it will be different when using popout windows.
     *
     * @official
     */
    activeWindow: Window;

    /**
     * Global reference to the app.
     *
     * @unofficial
     * @deprecated - Prefer not to use this value directly.
     */
    app: App;

    /**
     * Minified reference to {@link Object.hasOwnProperty}.
     *
     * @unofficial
     */
    bl: typeof Object.hasOwnProperty;

    /**
     * Native Blink engine fetch, used to bypass patched fetch implementations.
     *
     * @unofficial
     */
    blinkfetch: typeof fetch;

    /**
     * Native Blink engine FormData constructor.
     *
     * @unofficial
     */
    blinkFormData: typeof FormData;

    /**
     * Native Blink engine Headers constructor.
     *
     * @unofficial
     */
    blinkHeaders: typeof Headers;

    /**
     * Native Blink engine Request constructor.
     *
     * @unofficial
     */
    blinkRequest: typeof Request;

    /**
     * Native Blink engine Response constructor.
     *
     * @unofficial
     */
    blinkResponse: typeof Response;

    /**
     * Capacitor runtime for accessing native device APIs on mobile.
     *
     * @unofficial
     */
    Capacitor: CapacitorGlobal;

    /**
     * Registry of available Capacitor platform implementations.
     *
     * @unofficial
     */
    CapacitorPlatforms: CapacitorPlatformsGlobal;

    /**
     * Minified reference to {@link Object.getOwnPropertyDescriptors}.
     *
     * @unofficial
     */
    Cf: typeof Object.getOwnPropertyDescriptors;

    /**
     * Global CodeMirror 5 instance.
     *
     * @unofficial
     */
    CodeMirror: CodeMirrorModule;

    /**
     * CodeMirror adapter providing CM5-compatible API over CM6.
     *
     * @unofficial
     */
    CodeMirrorAdapter: CodeMirrorAdapterEx;

    /**
     * DOMPurify is a DOM-only, super-fast, uber-tolerant XSS sanitizer for HTML, MathML and SVG.
     *
     * @unofficial
     */
    DOMPurify: DOMPurifyEx;

    /**
     * Minified reference to {@link Object.propertyIsEnumerable}.
     *
     * @unofficial
     */
    El: typeof Object.propertyIsEnumerable;

    /**
     * Electron module for desktop platform APIs.
     *
     * @unofficial
     */
    electron: ElectronModule;

    /**
     * Electron BrowserWindow instance for the current window.
     *
     * @unofficial
     */
    electronWindow: ElectronWindow;

    /**
     * DOM elements and helpers for the app frame/window chrome.
     *
     * @unofficial
     */
    frameDom: FrameDom;

    /**
     * Constructor for the Capacitor file system adapter.
     *
     * @unofficial
     */
    FS: ExtractConstructor<CapacitorAdapterFs>;

    /**
     * Global i18next internationalization framework instance.
     *
     * @unofficial
     */
    i18next: I18n;

    /**
     * MathJax instance for rendering mathematical notation.
     *
     * @unofficial
     */
    MathJax?: MathJaxEx;

    /**
     * Mermaid library instance for rendering diagrams and charts.
     *
     * @unofficial
     */
    mermaid?: Mermaid;

    /**
     * Parse, validate, manipulate, and display dates in javascript.
     *
     * @unofficial
     */
    moment: typeof momentInstance;

    /**
     * Minified reference to {@link Object.getOwnPropertySymbols}.
     *
     * @unofficial
     */
    mr: typeof Object.getOwnPropertySymbols;

    /**
     * Notification component. Use to present timely, high-value information.
     *
     * @unofficial
     */
    Notice: typeof NoticeInstance;

    /**
     * Invoke obsidian protocol action.
     *
     * @unofficial
     */
    OBS_ACT?: ObsidianProtocolHandler;

    /**
     * Whether the device is a foldable iPhone.
     *
     * @unofficial
     */
    OBS_FOLDABLE?: boolean;

    /**
     * Default internationalization strings bundled with Obsidian.
     *
     * @unofficial
     */
    OBSIDIAN_DEFAULT_I18N: Localization;

    /**
     * PDF.js library for parsing and rendering PDF documents.
     *
     * @unofficial
     */
    pdfjsLib?: PdfJsModule;

    /**
     * Testing utilities for PDF.js.
     *
     * @unofficial
     */
    pdfjsTestingUtils: PdfJsTestingUtils;

    /**
     * Pele library for rendering Mermaid diagrams.
     *
     * Not loaded at startup: unset until {@link obsidian#loadMermaid} (or a note with a diagram) has loaded it.
     *
     * @unofficial
     */
    pele?: PeleModule;

    /**
     * PixiJS library for 2D rendering (used for the graph view).
     *
     * Not loaded at startup: unset until {@link obsidian#loadPixi} (or a view that needs it) has loaded it.
     *
     * @unofficial
     */
    PIXI?: PixiModule;

    /**
     * Prism.js syntax highlighting library instance.
     *
     * @unofficial
     */
    Prism?: PrismModule;

    /**
     * Similar to `fetch()`, request a URL using HTTP/HTTPS, without any CORS restrictions.
     *
     * Returns the text value of the response.
     *
     * @unofficial
     */
    request: typeof requestInstance;

    /**
     * Similar to `fetch()`, request a URL using HTTP/HTTPS, without any CORS restrictions.
     *
     * @unofficial
     */
    requestUrl: typeof requestUrlInstance;

    /**
     * Scrypt key derivation function library for password-based encryption.
     *
     * @unofficial
     */
    scrypt: ScryptModule;

    /**
     * Minified reference to {@link Object.defineProperties}.
     *
     * @unofficial
     */
    Sf: typeof Object.defineProperties;

    /**
     * Temporary reference to the WebSQL database `changeVersion` method.
     *
     * @unofficial
     */
    temp1: Database['changeVersion'];

    /**
     * The style of the window title bar (e.g., "hidden", "default").
     *
     * @unofficial
     */
    titlebarStyle: string;

    /**
     * TurndownService for converting HTML to Markdown.
     *
     * @unofficial
     */
    TurndownService: import('../../turndown/internals/TurndownService/TurndownServiceConstructor.d.ts').TurndownServiceConstructor;

    /**
     * Electron WebView tag for embedding external web content.
     *
     * @unofficial
     */
    WebView: ElectronWebviewTag;

    /**
     * Minified reference to {@link Object.defineProperty}.
     *
     * @unofficial
     */
    wf: typeof Object.defineProperty;

    /**
     * Sends an AJAX request.
     *
     * @param options - The options for the AJAX request.
     * @example
     * ```ts
     * ajax({
     *     url: 'https://example.com',
     *     success: (response) => {
     *         console.log(response);
     *     },
     *     error: (error) => {
     *         console.error(error);
     *     }
     * });
     * ```
     * @official
     */
    ajax(options: AjaxOptions): void;

    /**
     * Sends an AJAX request and returns a promise.
     *
     * @param options - The options for the AJAX request.
     * @returns A promise that resolves to the response.
     * @example
     * ```ts
     * const response = await ajaxPromise({ url: 'https://example.com' });
     * console.log(response);
     * ```
     * @official
     */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Required by official API for declaration merging.
    ajaxPromise(options: AjaxOptions): Promise<any>;

    /**
     * Creates a new `<div>` element.
     *
     * @param o - The options object.
     * @param callback - A callback function to be called when the element is created.
     * @returns The created element.
     * @example
     * ```ts
     * createDiv({ text: 'foo' }, (div) => {
     *     div.createEl('strong', { text: 'bar' });
     * });
     * ```
     * @official
     */
    createDiv(o?: DomElementInfo | string, callback?: (el: HTMLDivElement) => void): HTMLDivElement;

    /**
     * Creates a new element.
     *
     * @typeParam K - The type of the element to create.
     * @param tag - The tag name of the element to create.
     * @param o - The options object.
     * @param callback - A callback function to be called when the element is created.
     * @returns The created element.
     * @example
     * ```ts
     * createEl('p', { text: 'foo' }, (p) => {
     *     p.createEl('strong', { text: 'bar' });
     * });
     * ```
     * @official
     */
    createEl<K extends keyof HTMLElementTagNameMap>(
      tag: K,
      o?: DomElementInfo | string,
      callback?: (el: HTMLElementTagNameMap[K]) => void
    ): HTMLElementTagNameMap[K];

    /**
     * Creates a new document fragment.
     *
     * @param callback - A callback function to be called when the element is created.
     * @returns The created element.
     * @example
     * ```ts
     * createFragment((fragment) => {
     *     fragment.createEl('p', { text: 'foo' });
     * });
     * ```
     * @official
     */
    createFragment(callback?: (el: DocumentFragment) => void): DocumentFragment;

    /**
     * Creates a new `<span>` element.
     *
     * @param o - The options object.
     * @param callback - A callback function to be called when the element is created.
     * @returns The created element.
     * @example
     * ```ts
     * createSpan({ text: 'foo' }, (span) => {
     *     span.createEl('strong', { text: 'bar' });
     * });
     * ```
     * @official
     */
    createSpan(o?: DomElementInfo | string, callback?: (el: HTMLSpanElement) => void): HTMLSpanElement;

    /**
     * Creates a new svg element such as `<svg>`, `<circle>`, `<rect>`, etc.
     *
     * @param tag - The tag name of the element to create.
     * @param o - The options object.
     * @param callback - A callback function to be called when the element is created.
     * @returns The created element.
     * @example
     * ```ts
     * createSvg('svg', { cls: 'foo bar' }, (svg) => {
     *     svg.createSvg('circle');
     * });
     * ```
     * @official
     */
    createSvg<K extends keyof SVGElementTagNameMap>(
      tag: K,
      o?: string | SvgElementInfo,
      callback?: (el: SVGElementTagNameMap[K]) => void
    ): SVGElementTagNameMap[K];

    /**
     * Finds the first element that matches the selector.
     *
     * @param selector - The selector to find the element with.
     * @returns The first element that matches the selector, or `null` if no match is found.
     * @example
     * ```ts
     * const element = document.body.createEl('p');
     * element.createEl('strong', { cls: 'foo' });
     * console.log(fish('.foo')); // <strong class="foo"></span>
     * console.log(fish('.bar')); // null
     * ```
     * @official
     */
    fish(selector: string): HTMLElement | null;

    /**
     * Finds all elements that match the selector.
     *
     * @param selector - The selector to find the elements with.
     * @returns An array of all elements that match the selector.
     * @example
     * ```ts
     * const element = document.body.createEl('p');
     * element.createEl('strong', { cls: 'foo' });
     * element.createEl('strong', { cls: 'foo' });
     * console.log(fishAll('.foo')); // [<strong class="foo"></strong>, <strong class="foo"></strong>]
     * console.log(fishAll('.bar')); // []
     * ```
     * @official
     */
    fishAll(selector: string): HTMLElement[];

    /**
     * Apply global DOM enhancements and polyfills used by Obsidian.
     *
     * @unofficial
     */
    globalEnhance(): void;

    /**
     * `vim.js` based on {@link https://github.com/codemirror/CodeMirror/commit/793c9e65e09ec7fba3f4f5aaf366b3d36e1a709e} (2021-12-04)
     *
     * Modified from {@link https://github.com/nightwing/cm6-vim-mode-experiment/blob/master/src/vim.js} 103a9b5 2021-12-03
     *
     * CodeMirror, copyright (c) by Marijn Haverbeke and others
     *
     * Distributed under an MIT license: {@link https://codemirror.net/5/LICENSE}
     *
     * Supported keybindings:
     *
     * Too many to list. Refer to defaultKeymap below.
     *
     * Supported Ex commands:
     *
     * Refer to defaultExCommandMap below.
     *
     * Registers: `unnamed`, `-`, `.`, `:`, `/`, `_`, `a-z`, `A-Z`, `0-9`.
     *
     * (Does not respect the special case for number registers when delete
     * operator is made with these commands: `%`, `(`, `)`, ` `, `/`, `?`, `n`, `N`, `{`, `}`).
     *
     * TODO: Implement the remaining registers.
     *
     * Marks: `a-z`, `A-Z`, and `0-9`.
     *
     * TODO: Implement the remaining special marks. They have more complex behavior.
     *
     * Events:
     *
     * `vim-mode-change` - raised on the editor anytime the current mode changes.
     *
     * Event object: `{mode: "visual", subMode: "linewise"}`.
     *
     * Code structure:
     *
     * 1. Default keymap.
     *
     * 2. Variable declarations and short basic helpers.
     *
     * 3. Instance (External API) implementation.
     *
     * 4. Internal state tracking objects (input state, counter) implementation and instantiation.
     *
     * 5. Key handler (the main command dispatcher) implementation.
     *
     * 6. Motion, operator, and action implementations.
     *
     * 7. Helper functions for the key handler, motions, operators, and actions.
     *
     * 8. Set up Vim to work as a keymap for CodeMirror.
     *
     * 9. Ex command implementations.
     *
     * @param CodeMirror - The CodeMirror adapter instance.
     * @returns The Vim API instance.
     * @unofficial
     */
    initVimMode(CodeMirror: CodeMirrorAdapterEx): VimApi;

    /**
     * Checks if the given object is a boolean.
     *
     * @param obj - The object to check.
     * @returns `true` if the object is a boolean, `false` otherwise.
     * @example
     * ```ts
     * console.log(isBoolean(false)); // true
     * console.log(isBoolean('not a boolean')); // false
     * ```
     * @official
     */
    isBoolean(obj: unknown): obj is boolean;

    /**
     * Minified helper to copy properties from source to target object.
     *
     * @param target - The target object to copy properties to.
     * @param source - The source object to copy properties from.
     * @returns The target object with copied properties.
     * @unofficial
     */
    li(target: object, source: object): object;

    /**
     * Minified helper to omit specified properties from an object.
     *
     * @param target - The source object to omit properties from.
     * @param propertyNames - The names of the properties to exclude.
     * @returns A new object without the specified properties.
     * @unofficial
     */
    mo(target: object, propertyNames: string[]): object;

    /**
     * Waits for the next animation frame.
     *
     * @returns A promise that resolves on the next animation frame.
     * @example
     * ```ts
     * await nextFrame();
     * ```
     * @official
     */
    nextFrame(): Promise<void>;

    /**
     * Open or create a WebSQL database.
     *
     * @param name - The name of the database.
     * @param version - The version of the database.
     * @param displayName - The display name of the database.
     * @param estimatedSize - The estimated size of the database in bytes.
     * @param creationCallback - Optional callback invoked when the database is created.
     * @returns The opened or created database.
     * @unofficial
     */
    openDatabase(
      name: string,
      version: string,
      displayName: string,
      estimatedSize: number,
      creationCallback?: (database: Database) => void
    ): Database;

    /**
     * Executes a function when the DOM is ready.
     *
     * @param fn - The function to execute when the DOM is ready.
     * @example
     * ```ts
     * ready(() => {
     *     console.log('DOM is ready');
     * });
     * ```
     * @official
     */
    ready(fn: () => unknown): void;

    /**
     * Select a language file location.
     *
     * @unofficial
     */
    selectLanguageFileLocation(): void;

    /**
     * Sleeps for a given number of milliseconds.
     *
     * @param ms - The number of milliseconds to sleep.
     * @returns A promise that resolves after the given number of milliseconds.
     * @example
     * ```ts
     * await sleep(1000);
     * ```
     * @official
     */
    sleep(ms: number): Promise<void>;

    /**
     * Minified helper to merge source properties into target object.
     *
     * @param target - The target object to merge properties into.
     * @param source - The source object to merge properties from.
     * @returns The target object with merged properties.
     * @unofficial
     */
    St(target: object, source: object | undefined): object;

    /**
     * Minified helper to set a property on an object.
     *
     * @param target - The object to set the property on.
     * @param propertyName - The name of the property.
     * @param propertyValue - The value to set.
     * @returns The set property value.
     * @unofficial
     */
    Tl(target: object, propertyName: string, propertyValue: unknown): unknown;
  }
}
