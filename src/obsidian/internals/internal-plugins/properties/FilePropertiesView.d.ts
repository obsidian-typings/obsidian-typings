import type {
  TFile,
  WorkspaceLeaf
} from 'obsidian';

import type { ViewType } from '../../../implementations/constants/ViewType.d.ts';
import type { MetadataEditor } from '../../MetadataEditor.d.ts';
import type { FileDetailsView } from '../../views/FileDetailsView.d.ts';
import type { PropertiesPluginInstance } from './PropertiesPluginInstance.d.ts';

/**
 * {@link obsidian#View} that displays frontmatter properties for the current file.
 *
 * @public
 * @unofficial
 */
export interface FilePropertiesView extends FileDetailsView {
  /** Message displayed when the file cannot have properties. */
  emptyStateEl: HTMLDivElement;

  /** Parsed properties of the file, or `null` when they are not valid or the file cannot have any. */
  frontmatter: null | Record<string, unknown>;

  /** Editor of the properties. */
  metadataEditor: MetadataEditor;

  /**
   * The file whose frontmatter the view is currently editing, or `null` when no supported file is loaded.
   */
  modifyingFile: null | TFile;

  /** Owning properties plugin. */
  plugin: PropertiesPluginInstance;

  /** Frontmatter of the file as a raw string, or `null` when none was read yet. */
  rawFrontmatter: null | string;

  /**
   * Whether the view can show properties.
   *
   * @returns Always `true`.
   */
  canShowProperties(): boolean;

  /**
   * Constructor.
   *
   * @param leaf - The workspace leaf.
   * @param propertiesPluginInstance - The properties plugin instance.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor3__?(leaf: WorkspaceLeaf, propertiesPluginInstance: PropertiesPluginInstance): this;

  /** Move the focus past the properties. The view has nothing after them, so this does nothing. */
  focusAfterMetadata(): void;

  /** Move the focus before the properties. The view has nothing before them, so this does nothing. */
  focusBeforeMetadata(): void;

  /**
   * Returns the file.
   *
   * @returns The current file.
   */
  getFile(): TFile;

  /**
   * Get the source id of the links the view shows.
   *
   * @returns Always `properties`.
   */
  getHoverSource(): string;

  /**
   * Get the current view type.
   *
   * @returns The file properties view type.
   */
  getViewType(): typeof ViewType.FileProperties;

  /**
   * Checks the file is an markdown file.
   *
   * @param file - The file to check.
   * @returns Whether the file is a supported markdown file.
   */
  isSupportedFile(file: TFile): boolean;

  /**
   * Handle a file content change and refresh properties.
   *
   * @param file - The changed file.
   * @returns Resolves when the properties are refreshed.
   */
  onFileChange(file: TFile): Promise<unknown>;

  /** Called when the properties are folded. The view does not save folds, so this does nothing. */
  onMarkdownFold(): void;

  /**
   * Handle a quick preview update for the file.
   *
   * @param file - The file being previewed.
   * @param t - The preview data.
   */
  onQuickPreview(file: TFile, t: unknown): void;

  /**
   * Reads the file if it is supported.
   *
   * @param file - The file to read.
   * @returns A promise that resolves with the file contents.
   */
  readSupportedFile(file: TFile): Promise<unknown>;

  /**
   * Save the modified frontmatter data to the file.
   *
   * @param e - The frontmatter data to save.
   */
  saveFrontmatter(e: unknown): void;

  /** Open the file in source mode, used by the "Show source" button of invalid properties. */
  showSource(): void;

  /**
   * Refresh the file properties view.
   */
  update(): void;

  /**
   * Update the empty state display when no properties exist.
   */
  updateEmptyState(): void;

  /**
   * Update the frontmatter of a file with new property data.
   *
   * @param file - The file to update.
   * @param t - The new property data.
   * @returns The update result.
   */
  updateFrontmatter(file: TFile, t: unknown): unknown;
}
