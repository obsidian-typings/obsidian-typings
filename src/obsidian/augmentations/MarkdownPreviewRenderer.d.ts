import type { getMarkdownPreviewRendererConstructor } from '../implementations/constructors/augmentations/getMarkdownPreviewRendererConstructor.d.ts';
import type { CodeBlockPostProcessorHandler } from '../internals/CodeBlockPostProcessorHandler.d.ts';
import type { DomEventsHandlers } from '../internals/DomEventsHandlers.d.ts';
import type { FoldInfo } from '../internals/FoldInfo.d.ts';
import type { MarkdownPreviewParseResult } from '../internals/markdown-preview/MarkdownPreviewParseResult.d.ts';
import type { MarkdownPreviewRendererOwner } from '../internals/markdown-preview/MarkdownPreviewRendererOwner.d.ts';
import type { RendererSectionHighlightRange } from '../internals/markdown-preview/RendererSectionHighlightRange.d.ts';
import type { MarkdownPreviewRecycler } from '../internals/MarkdownPreviewRecycler.d.ts';
import type { RendererSection } from '../internals/RendererSection.d.ts';

export {};

declare module 'obsidian' {
  /**
   * The renderer of the markdown preview.
   *
   * @since 0.9.7
   */
  interface MarkdownPreviewRenderer {
    /**
     * Whether half a viewport of empty space is left below the content.
     *
     * @unofficial
     */
    addBottomPadding: boolean;

    /**
     * The rendered sections whose asynchronous post processors have not finished.
     *
     * @unofficial
     */
    asyncSections: RendererSection[];

    /**
     * Cancels the queued render. `null` when none is queued.
     *
     * @unofficial
     */
    cancelRender: (() => void) | null;

    /**
     * The CSS classes from the frontmatter that are set on the preview element.
     *
     * @unofficial
     */
    cssClasses: null | string[];

    /**
     * The `.mod-footer.mod-ui` section after the content, or `null` when there is none.
     *
     * @unofficial
     */
    footer: null | RendererSection;

    /**
     * The frontmatter of the last parsed text. `undefined` when it has none.
     *
     * @unofficial
     */
    frontmatter: FrontMatterCache | null | undefined;

    /**
     * The `.mod-header.mod-ui` section before the content, or `null` when there is none.
     *
     * @unofficial
     */
    header: null | RendererSection;

    /**
     * The time of the last parse, in milliseconds since the epoch.
     *
     * @unofficial
     */
    lastRender: number;

    /**
     * The scroll position at the last update of the virtual display, in pixels.
     *
     * @unofficial
     */
    lastScroll: number;

    /**
     * The time of the last scroll by the user, in milliseconds since the epoch.
     *
     * @unofficial
     */
    lastScrollTs: number;

    /**
     * The text of the last parse, or `null` when the next render must parse again.
     *
     * @unofficial
     */
    lastText: null | string;

    /**
     * The component that the renderer reports to.
     *
     * @unofficial
     */
    owner: MarkdownPreviewRendererOwner;

    /**
     * Whether the parser reads the frontmatter.
     *
     * @unofficial
     */
    parseFrontmatter: boolean;

    /**
     * Whether the worker is parsing the text.
     *
     * @unofficial
     */
    parsing: boolean;

    /**
     * The `.markdown-preview-view` element, which scrolls.
     *
     * @unofficial
     */
    previewEl: HTMLDivElement;

    /**
     * The element that takes the height of the sections above the attached ones.
     *
     * @unofficial
     */
    pusherEl: HTMLDivElement;

    /**
     * Whether the queued render runs on the next animation frame. Otherwise it runs after a delay.
     *
     * @unofficial
     */
    queuedHigh: boolean;

    /**
     * The rendered sections of the previous parse whose elements can be used again.
     *
     * @unofficial
     */
    recycledSections: RendererSection[];

    /**
     * The callbacks to run when the pending render completes, or `null` when none is pending.
     *
     * @unofficial
     */
    rendered: (() => void)[] | null;

    /**
     * The width of the preview element that the sections were measured at, in pixels.
     *
     * @unofficial
     */
    renderedWidth: number;

    /**
     * How many viewport heights are rendered above and below the viewport.
     *
     * @unofficial
     */
    renderExtra: number;

    /**
     * The least height that is rendered above and below the viewport, in pixels.
     *
     * @unofficial
     */
    renderExtraMinPx: number;

    /**
     * Whether the renderer caused the next scroll event itself.
     *
     * @unofficial
     */
    scrolling: boolean;

    /**
     * Every section of the document, the header and the footer included.
     *
     * @unofficial
     */
    sections: RendererSection[];

    /**
     * The `.markdown-preview-sizer` element, which holds the attached sections.
     *
     * @unofficial
     */
    sizerEl: HTMLDivElement;

    /**
     * The text to render.
     *
     * @unofficial
     */
    text: string;

    /**
     * The height above the first section, in pixels.
     *
     * @unofficial
     */
    topSpace: number;

    /**
     * The height of the viewport at the last resize, in pixels.
     *
     * @unofficial
     */
    viewportHeight: number;

    /**
     * The path of the worker script that parses long texts.
     *
     * @unofficial
     */
    workerPath: string;

    /**
     * Adds a footer section to the rendered preview.
     *
     * @unofficial
     */
    addFooter(): void;

    /**
     * Adds a header section to the rendered preview.
     *
     * @unofficial
     */
    addHeader(): void;

    /**
     * Applies fold information to the preview.
     *
     * @param foldInfo - The fold information to apply, or `null` to clear.
     * @unofficial
     */
    applyFoldInfo(foldInfo: FoldInfo | null): void;

    /**
     * Scrolls the preview to a position.
     *
     * @param scroll - The scroll position.
     * @param options - Scroll options.
     * @returns Whether the scroll was applied.
     * @unofficial
     */
    applyScroll(scroll: number, options?: MarkdownPreviewScrollOptions): boolean;

    /**
     * Scrolls the preview to a position once rendering has completed.
     *
     * @param scroll - The scroll position.
     * @param options - Scroll options.
     * @param callback - Called once the scroll has been applied.
     * @unofficial
     */
    applyScrollDelayed(scroll: number, options?: MarkdownPreviewScrollOptions, callback?: () => void): void;

    /**
     * Scrolls the preview so the given section is at the top.
     *
     * @param section - The section to scroll to.
     * @returns `true` when the scroll was applied, otherwise `undefined`.
     * @unofficial
     */
    applyScrollSection(section: RendererSection): boolean | undefined;

    /**
     * Checks whether an element belongs to this renderer.
     *
     * @param el - The element to check.
     * @returns Whether the element belongs to this renderer.
     * @unofficial
     */
    belongsToMe(el: HTMLElement): boolean;

    /**
     * Removes child components whose elements no longer belong to this renderer.
     *
     * @unofficial
     */
    cleanupParentComponents(): void;

    /**
     * Clears the rendered sections.
     *
     * @unofficial
     */
    clear(): void;

    /**
     * Constructor.
     *
     * To get the constructor instance, use {@link getMarkdownPreviewRendererConstructor} from `obsidian-typings/implementations`.
     *
     * @param owner - The component that the renderer reports to.
     * @param domEventsHandlers - The handlers of the clicks and drags in the preview.
     * @param containerEl - The element to create the preview in.
     * @param workerPath - The path of the worker script that parses long texts.
     * @param observeInsertion - Whether to render when the preview is inserted into the document. Defaults to `true`.
     * @returns The new instance.
     * @unofficial
     * @deprecated - Added only for typing purposes.
     */
    constructor__?(
      owner: MarkdownPreviewRendererOwner,
      domEventsHandlers: DomEventsHandlers,
      containerEl: HTMLElement,
      workerPath: string,
      observeInsertion?: boolean
    ): this;

    /**
     * Folds all headings in the preview.
     *
     * @unofficial
     */
    foldAllHeadings(): void;

    /**
     * Folds all lists in the preview.
     *
     * @unofficial
     */
    foldAllLists(): void;

    /**
     * Gets the current fold information.
     *
     * @returns The fold information.
     * @unofficial
     */
    getFoldInfo(): FoldInfo;

    /**
     * Gets the internal-link href for an element, if it belongs to this renderer.
     *
     * @param el - The element to read the href from.
     * @returns The href, or `null` if not an internal link belonging to this renderer.
     * @unofficial
     */
    getInternalLinkHref(el: HTMLElement): null | string;

    /**
     * Gets the current scroll position.
     *
     * @returns The scroll position, or `null` when there are no sections.
     * @unofficial
     */
    getScroll(): null | number;

    /**
     * Gets the section whose element contains the given element.
     *
     * @param el - The element to search for.
     * @returns The containing section, or `null` if none.
     * @unofficial
     */
    getSectionContainer(el: HTMLElement): null | RendererSection;

    /**
     * Gets the section whose element contains the given element.
     *
     * @param el - The element to search for.
     * @returns The section, or `null` if none.
     * @unofficial
     */
    getSectionForElement(el: HTMLElement): null | RendererSection;

    /**
     * Gets section information for an element.
     *
     * @param el - The element to get section info for.
     * @returns The section information, or `null` if the element does not belong to this renderer.
     * @unofficial
     */
    getSectionInfo(el: HTMLElement): MarkdownSectionInformation | null;

    /**
     * Gets the scroll-top offset of a section.
     *
     * @param section - The section to measure.
     * @returns The offset in pixels, or `-1` if not found.
     * @unofficial
     */
    getSectionTop(section: RendererSection): number;

    /**
     * Checks whether an element belongs to one of this renderer's sections.
     *
     * @param el - The element to check.
     * @returns Whether the element is one of this renderer's sections.
     * @unofficial
     */
    handleDetached(el: HTMLElement): boolean;

    /**
     * Opens the clicked preview image in the image viewer.
     *
     * @param evt - The click event.
     * @param targetEl - The clicked media element.
     * @unofficial
     */
    handleMediaClick(evt: MouseEvent, targetEl: HTMLElement): void;

    /**
     * Briefly highlights an element.
     *
     * @param el - The element to highlight.
     * @unofficial
     */
    highlightEl(el: HTMLElement): void;

    /**
     * Measure the sections attached to the sizer, and the space above them.
     *
     * @unofficial
     */
    measureAttachedSections(): void;

    /**
     * Measures the rendered height of a section.
     *
     * @param section - The section to measure.
     * @unofficial
     */
    measureSection(section: RendererSection): void;

    /**
     * Handles a checkbox click within the preview.
     *
     * @param evt - The mouse event.
     * @param el - The checkbox element.
     * @unofficial
     */
    onCheckboxClick(evt: MouseEvent, el: HTMLElement): void;

    /**
     * Handles a footnote-link click within the preview.
     *
     * @param evt - The mouse event.
     * @param el - The footnote-link element.
     * @unofficial
     */
    onFootnoteLinkClick(evt: MouseEvent, el: HTMLElement): void;

    /**
     * Handles a heading-collapse-indicator click within the preview.
     *
     * @param evt - The mouse event.
     * @param el - The collapse-indicator element.
     * @unofficial
     */
    onHeadingCollapseClick(evt: MouseEvent, el: HTMLElement): void;

    /**
     * Handles a list-collapse-indicator click within the preview.
     *
     * @param evt - The mouse event.
     * @param el - The collapse-indicator element.
     * @unofficial
     */
    onListCollapseClick(evt: MouseEvent, el: HTMLElement): void;

    /**
     * Renders the queued sections.
     *
     * @unofficial
     */
    onRender(): void;

    /**
     * Registers a callback to run after the next render, or immediately if already rendered.
     *
     * @param callback - The callback to run.
     * @unofficial
     */
    onRendered(callback: () => void): void;

    /**
     * Handles a resize of the preview container.
     *
     * @unofficial
     */
    onResize(): void;

    /**
     * Handles a scroll of the preview container.
     *
     * @unofficial
     */
    onScroll(): void;

    /**
     * Parses the current text asynchronously.
     *
     * @unofficial
     */
    parseAsync(): void;

    /**
     * Finalizes a parse result into sections.
     *
     * @param text - The parsed text.
     * @param parseResult - The parse output.
     * @unofficial
     */
    parseFinish(text: string, parseResult: MarkdownPreviewParseResult): void;

    /**
     * Parses the current text synchronously.
     *
     * @unofficial
     */
    parseSync(): void;

    /**
     * Scroll to a line, one attempt of {@link applyScroll}.
     *
     * @param scroll - The line to scroll to, with a fraction.
     * @param scrollTop - The scroll position before the first attempt.
     * @param retry - Whether to give up with `null` when the sections move while scrolling, so that the scroll is tried again.
     * @param options - The scroll options.
     * @returns `true` when done, `false` when a section is not computed yet, or `null` to try again.
     * @unofficial
     */
    placeScroll(scroll: number, scrollTop: number, retry: boolean, options?: MarkdownPreviewScrollOptions): boolean | null;

    /**
     * Queues a render of the preview.
     *
     * @unofficial
     */
    queueRender(): void;

    /**
     * Removes the footer section from the preview.
     *
     * @unofficial
     */
    removeFooter(): void;

    /**
     * Removes the header section from the preview.
     *
     * @unofficial
     */
    removeHeader(): void;

    /**
     * Renders search highlights across a range of sections.
     *
     * @param startSection - The first section index.
     * @param endSection - The last section index.
     * @unofficial
     */
    renderHighlights(startSection: number, endSection: number): void;

    /**
     * Re-renders the preview.
     *
     * @param full - Whether to fully re-render every section.
     * @unofficial
     */
    rerender(full?: boolean): void;

    /**
     * Set the scroll position inside a section, and update the virtual display.
     *
     * @param section - The section.
     * @param scrollTop - The new scroll position.
     * @param previousScrollTop - The scroll position before.
     * @returns Whether the section kept its top and its height.
     * @unofficial
     */
    scrollInSection(section: RendererSection, scrollTop: number, previousScrollTop: number): boolean;

    /**
     * Selects a range within the preview, scrolling its section into view.
     *
     * @param range - The range to select.
     * @unofficial
     */
    selectRange(range: RendererSectionHighlightRange): void;

    /**
     * Sets the preview text and queues a render.
     *
     * @param text - The text to render.
     * @unofficial
     */
    set(text: string): void;

    /**
     * Collapses or expands the lists within an element.
     *
     * @param el - The element containing the lists.
     * @param collapsed - Whether to collapse the lists.
     * @unofficial
     */
    setListCollapse(el: HTMLElement, collapsed: boolean): void;

    /**
     * Ensures a section is shown, updating the virtual display.
     *
     * @param section - The section to show.
     * @unofficial
     */
    showSection(section: RendererSection): void;

    /**
     * Unfolds all headings in the preview.
     *
     * @unofficial
     */
    unfoldAllHeadings(): void;

    /**
     * Unfolds all lists in the preview.
     *
     * @unofficial
     */
    unfoldAllLists(): void;

    /**
     * Re-measures the footer section.
     *
     * @unofficial
     */
    updateFooter(): void;

    /**
     * Re-measures the header section.
     *
     * @unofficial
     */
    updateHeader(): void;

    /**
     * Recomputes which sections should be shown based on heading-fold levels.
     *
     * @unofficial
     */
    updateShownSections(): void;

    /**
     * Updates the virtually-rendered sections for the current scroll position.
     *
     * @param scrollTop - An optional explicit scroll-top to use.
     * @unofficial
     */
    updateVirtualDisplay(scrollTop?: number): void;
  }

  namespace MarkdownPreviewRenderer {
    /**
     * The currently registered code block post processors.
     *
     * @unofficial
     */
    const codeBlockPostProcessors: Record<string, CodeBlockPostProcessorHandler>;

    /**
     * The registered post processors, sorted by their `sortOrder`.
     *
     * @unofficial
     */
    const postProcessors: MarkdownPostProcessor[];

    /**
     * The registered recyclers. After a section renders, each one may swap an element of it for an element of a recycled section, such as an already rendered Mermaid diagram.
     *
     * @unofficial
     */
    const recyclers: MarkdownPreviewRecycler[];

    /**
     * Checks whether an element belongs to a container rather than to a nested preview or Bases view inside it.
     *
     * @param el - The element.
     * @param containerEl - The container.
     * @param fallback - Decides for an element whose ancestors end before the container is reached.
     * @returns Whether the element belongs to the container.
     *
     * @unofficial
     */
    function belongsToMe(el: HTMLElement | null, containerEl: HTMLElement, fallback?: (el: HTMLElement) => boolean): boolean;
    /**
     * Create a code block post processor.
     *
     * @param language - The language of the code block.
     * @param handler - Renders the code block, given its source, the element to render into, and the context.
     * @returns The code block post processor.
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link createCodeBlockPostProcessor} instead.
     * @since 0.12.11
     */
    function createCodeBlockPostProcessor__(
      language: string,
      handler: (source: string, el: HTMLElement, ctx: MarkdownPostProcessorContext) => Promise<unknown> | void
    ): (el: HTMLElement, ctx: MarkdownPostProcessorContext) => void;

    /**
     * Register a code block post processor for the given language.
     *
     * `Plugin.registerMarkdownCodeBlockProcessor` calls it after registering the post processor, and its cleanup calls {@link unregisterCodeBlockPostProcessor}.
     *
     * @param language - The language of the code block.
     * @param handler - The handler of the code block.
     * @throws Error if a code block post processor for the language is already registered.
     *
     * @remark Views will not reflect the registration until being re-rendered.
     * @unofficial
     */
    function registerCodeBlockPostProcessor(language: string, handler: CodeBlockPostProcessorHandler): void;

    /**
     * Registers the DOM events.
     *
     * @param el - The element to register the events on.
     * @param handlers - The handlers to register.
     * @param childElFn - The function to determine if `childEl` belongs to the `el`.
     *
     * @unofficial
     */
    function registerDomEvents(
      el: HTMLElement,
      handlers: DomEventsHandlers,
      childElFn?: (childEl: HTMLElement) => boolean
    ): void;

    /**
     * Register a post processor.
     *
     * @param postProcessor - The post processor to register.
     * @param sortOrder - The sort order. Determines when this post processor runs with respect to other post processors registered by the core and plugins.
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link registerPostProcessor} instead.
     * @since 0.10.12
     */
    function registerPostProcessor__(postProcessor: MarkdownPostProcessor, sortOrder?: number): void;

    /**
     * Registers a recycler.
     *
     * @param recycler - The recycler.
     *
     * @unofficial
     */
    function registerRecycler(recycler: MarkdownPreviewRecycler): void;

    /**
     * Remove the code block post processor currently registered with the given language.
     *
     * @param language - The language to unregister the post processor for.
     *
     * @remark Views will not reflect the removal until being re-rendered.
     * @unofficial
     */
    function unregisterCodeBlockPostProcessor(language: string): void;

    /**
     * Unregister a post processor.
     *
     * @param postProcessor - The post processor to unregister.
     *
     * @official
     * @deprecated - Added only for typing purposes. Use {@link unregisterPostProcessor} instead.
     * @since 0.9.7
     */
    function unregisterPostProcessor__(postProcessor: MarkdownPostProcessor): void;

    /**
     * Unregisters a recycler.
     *
     * @param recycler - The recycler.
     *
     * @unofficial
     */
    function unregisterRecycler(recycler: MarkdownPreviewRecycler): void;
  }
}
