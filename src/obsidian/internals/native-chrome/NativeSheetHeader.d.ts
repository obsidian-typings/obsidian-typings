import type { ControlButtonGroup } from '../controls/ControlButtonGroup.d.ts';

/**
 * The header of a native sheet.
 *
 * @public
 * @unofficial
 */
export interface NativeSheetHeader {
  /**
   * The buttons of the header.
   */
  headerButtons: ControlButtonGroup;

  /**
   * The element the sheet shows.
   */
  modalEl: HTMLElement;

  /**
   * The element of the title.
   */
  titleEl: HTMLElement;
}
