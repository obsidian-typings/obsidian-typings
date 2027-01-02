import type {
  TFile,
  Workspace,
  WorkspaceMobileDrawer
} from 'obsidian';

import type { MobileFileInfoRenderer } from './MobileFileInfoRenderer.d.ts';

/**
 * The right mobile drawer, whose header shows the active file. On mobile, it is the {@link obsidian#Workspace.rightSplit}.
 *
 * @public
 * @unofficial
 */
export interface MobileRightDrawer extends WorkspaceMobileDrawer {
  /** The active file, or `null`. */
  file: null | TFile;

  /** The pieces of file information in the header, one per entry of {@link obsidian#Workspace.mobileFileInfos}. */
  fileInfoElToRenderer: MobileFileInfoRenderer[];

  /** The element that shows the name of the active file. */
  fileNameEl: HTMLDivElement;

  /** The part of the header that shows the name and the information of the active file. A click on it opens a modal with more of them. */
  headerLeftEl: HTMLDivElement;

  /**
   * Constructor.
   *
   * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<MobileRightDrawer\>}.
   *
   * @param workspace - The workspace.
   * @param id - The id of the drawer. A new one is generated when it is left out.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor4__?(workspace: Workspace, id?: string): this;

  /**
   * Show the opened file.
   *
   * @param file - The file, or `null`.
   */
  onFileOpen(file: null | TFile): void;

  /**
   * Draw the file information again when the active file is edited.
   *
   * @param file - The edited file.
   */
  onQuickPreview(file: TFile): void;

  /** Update the class of the drawer that says whether any file information is shown. */
  updateHasFileInfo(): void;

  /** Draw the file information again. */
  updateInfo(): void;

  /**
   * Show the name of a file.
   *
   * @param file - The file, or `null` to show that there is none.
   */
  updateName(file: null | TFile): void;
}
