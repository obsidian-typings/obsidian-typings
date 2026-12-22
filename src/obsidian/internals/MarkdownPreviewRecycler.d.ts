import type { RendererSection } from './RendererSection.d.ts';

/**
 * Called by the markdown preview after a section renders, to swap an element of the section for one taken from the sections recycled by the last render.
 *
 * @param sectionEl - The element of the section just rendered.
 * @param recycledSections - The sections recycled by the last render.
 *
 * @public
 * @unofficial
 */
export type MarkdownPreviewRecycler = (sectionEl: HTMLElement, recycledSections: RendererSection[]) => void;
