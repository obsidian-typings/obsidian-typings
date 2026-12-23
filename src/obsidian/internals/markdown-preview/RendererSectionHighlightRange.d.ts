import type { RendererSection } from '../RendererSection.d.ts';
import type { RendererSectionHighlightRect } from './RendererSectionHighlightRect.d.ts';

/**
 * A search match in a section of the preview.
 *
 * @public
 * @unofficial
 */
export interface RendererSectionHighlightRange {
  /** Whether this is the selected match. */
  active: boolean;

  /** The end of the match in the text content of the section. */
  end: number;

  /** The rectangles that highlight the match. Not set until they are measured. */
  rects?: null | RendererSectionHighlightRect[];

  /** The section that holds the match. */
  section: RendererSection;

  /** The start of the match in the text content of the section. */
  start: number;
}
