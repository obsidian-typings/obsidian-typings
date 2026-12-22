import type {
  App,
  Debouncer,
  TFile,
  Vault
} from 'obsidian';

import type { InternalPluginInstance } from '../InternalPluginInstance.d.ts';
import type { PublishCustomUrl } from './PublishCustomUrl.d.ts';
import type { PublishFileDiff } from './PublishFileDiff.d.ts';
import type { PublishModal } from './PublishModal.d.ts';
import type { PublishPasswordList } from './PublishPasswordList.d.ts';
import type { PublishPlugin } from './PublishPlugin.d.ts';
import type { PublishRemoteFileList } from './PublishRemoteFileList.d.ts';
import type { PublishSection } from './PublishSection.d.ts';
import type { PublishSiteOptions } from './PublishSiteOptions.d.ts';

/**
 * Plugin instance for Obsidian Publish, managing cloud publishing of vault content.
 *
 * @public
 * @unofficial
 */
export interface PublishPluginInstance extends InternalPluginInstance<PublishPlugin> {
  /**
   * Reference to the app.
   */
  app: App;

  /** The folders whose files are not published unless a file asks for it. */
  excludes: string[];

  /** The host that serves the site API, `null` when no site is set up. */
  host: null | string;

  /** The folders whose files are selected for publishing. */
  includes: string[];

  /** Whether the account collaborates on the site rather than owns it, `null` before the first {@link PublishPluginInstance.scanForChanges}. */
  isGuest: boolean | null;

  /** The Publish changes dialog, `null` until it is first opened. */
  modal: null | PublishModal;

  /**
   * Reference to the publish plugin registration.
   */
  plugin: PublishPlugin;

  /** Debounced {@link PublishPluginInstance.saveData}. */
  requestSaveData: Debouncer<[], Promise<void>>;

  /** The id of the site the vault publishes to, `null` when none is set up. */
  siteId: null | string;

  /** The vault. */
  vault: Vault;

  /**
   * Add a password to the site.
   *
   * @param name - The nickname of the password.
   * @param password - The password.
   * @returns The server response.
   */
  apiAddPassword(name: string, password: string): Promise<unknown>;

  /**
   * Get or set the custom domain of the site.
   *
   * @param url - The domain to set. Omit it to only read the current one.
   * @param shouldRedirect - Whether visitors are redirected to the domain.
   * @returns The custom domain.
   */
  apiCustomUrl(url?: string, shouldRedirect?: boolean): Promise<PublishCustomUrl>;

  /**
   * Delete a password of the site.
   *
   * @param index - The index of the password in {@link PublishPasswordList.pass}.
   * @returns The server response.
   */
  apiDelPassword(index: number): Promise<unknown>;

  /**
   * Download the published version of a file.
   *
   * @param path - The vault path.
   * @returns The contents.
   */
  apiDownloadFile(path: string): Promise<ArrayBuffer>;

  /**
   * Get the passwords of the site.
   *
   * @returns The passwords.
   */
  apiGetPassword(): Promise<PublishPasswordList>;

  /**
   * List the published files.
   *
   * @returns The files.
   */
  apiList(): Promise<PublishRemoteFileList>;

  /**
   * Get or change the site options.
   *
   * @param options - The options to change. Omit them to only read the current ones.
   * @returns The site options.
   */
  apiOptions(options?: PublishSiteOptions): Promise<PublishSiteOptions>;

  /**
   * Remove a file from the site.
   *
   * @param path - The vault path.
   * @returns The server response.
   */
  apiRemoveFile(path: string): Promise<unknown>;

  /**
   * Publish a file. Throws when it is larger than 50 MB.
   *
   * @param file - The file.
   * @returns The server response.
   */
  apiUploadFile(file: TFile): Promise<unknown>;

  /**
   * Hash the contents of a file.
   *
   * @param file - The file.
   * @returns The hash.
   */
  computeHash(file: TFile): Promise<string>;

  /**
   * Get the slug of the current site.
   *
   * @returns The site's slug, or its id when the lookup fails.
   */
  getCurrentSlug(): Promise<string>;

  /**
   * Get the content hash of a file, from the metadata cache when it matches the file.
   *
   * @param file - The file.
   * @returns The hash.
   */
  getHash(file: TFile): Promise<string>;

  /**
   * Get the content hash of a file from the metadata cache.
   *
   * @param file - The file.
   * @returns The hash, `null` when the cache does not match the file.
   */
  getHashFromMetadataCache(file: TFile): null | string;

  /**
   * Get whether a file is marked for publishing, by its `publish` property or else by the excluded and included folders.
   *
   * @param file - The file.
   * @returns Whether it is, `null` when nothing marks it.
   */
  getPublishFlag(file: TFile): boolean | null;

  /**
   * Check whether a file can be published.
   *
   * @param file - The file.
   * @returns Whether it can.
   */
  isFileSupported(file: TFile): boolean;

  /**
   * Load the plugin data.
   *
   * @returns A promise that resolves when the data is loaded.
   */
  loadData(): Promise<void>;

  /**
   * Open the Publish changes dialog, creating it on first use.
   *
   * @param getSection - Picks the dialog step to open instead of the review step.
   */
  openModal(getSection?: (modal: PublishModal) => PublishSection): void;

  /** Open the Publish changes dialog. */
  openPublishChanges(): void;

  /**
   * Save the plugin data.
   *
   * @returns A promise that resolves when the data is saved.
   */
  saveData(): Promise<void>;

  /**
   * Compare the vault with the site.
   *
   * @returns The changes, unchanged published files included.
   */
  scanForChanges(): Promise<PublishFileDiff[]>;

  /**
   * Replace the excluded folders and save them.
   *
   * @param folders - The folders.
   * @returns A promise that resolves when the data is saved.
   */
  setExcludes(folders: string[]): Promise<void>;

  /**
   * Replace the included folders and save them.
   *
   * @param folders - The folders.
   * @returns A promise that resolves when the data is saved.
   */
  setIncludes(folders: string[]): Promise<void>;

  /**
   * Set the site the vault publishes to and save it.
   *
   * @param siteId - The site id, `null` to set up none.
   * @param host - The host that serves the site API.
   * @returns A promise that resolves when the data is saved.
   */
  setup(siteId: null | string, host: null | string): Promise<void>;

  /**
   * Open the Publish changes dialog and publish a file.
   *
   * @param file - The file.
   */
  uploadFile(file: TFile): void;

  /** Open the Publish changes dialog on the list of sites. */
  viewSites(): void;
}
