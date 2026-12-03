import type {
  App,
  CliFlag,
  TFile
} from 'obsidian';

import type { getCliConstructor } from '../../implementations/constructors/internals/getCliConstructor.d.ts';
import type { CliHandlerEntry } from './CliHandlerEntry.d.ts';
import type { CliTreeNode } from './CliTreeNode.d.ts';
import type { TryResolveFileParams } from './TryResolveFileParams.d.ts';

/**
 * Command-line interface handler for Obsidian.
 *
 * @public
 * @unofficial
 */
export interface Cli {
  /**
   * Reference to the app.
   */
  app: App;

  /**
   * Registered CLI command handlers.
   */
  handlers: Map<string, CliHandlerEntry>;

  /**
   * Constructor.
   *
   * To get the constructor instance, use {@link getCliConstructor} from `obsidian-typings/implementations`.
   *
   * @param app - The app.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor__?(app: App): this;

  /**
   * Format tree nodes as an ASCII tree.
   *
   * @param nodes - The tree nodes to format.
   * @param prefix - The indentation prefix for nested nodes.
   * @returns The formatted ASCII tree string.
   */
  formatAsciiTree(nodes: CliTreeNode[], prefix?: string): string;

  /**
   * Format a root label and child nodes as an ASCII tree.
   *
   * @param root - The root label.
   * @param children - The child tree nodes.
   * @returns The formatted ASCII tree string with root.
   */
  formatAsciiTreeWithRoot(root: string, children: CliTreeNode[]): string;

  /**
   * Format two strings as a unified diff.
   *
   * @param oldText - The original text.
   * @param newText - The modified text.
   * @param oldName - The label for the original text.
   * @param newName - The label for the modified text.
   * @returns The formatted diff string.
   */
  formatDiff(oldText: string, newText: string, oldName: string, newName: string): string;

  /**
   * Format data as a table in JSON, CSV, or TSV format.
   *
   * @param headers - Column header names.
   * @param rows - Row data as arrays of strings.
   * @param format - Output format.
   * @returns The formatted table string.
   */
  formatTable(headers: string[], rows: string[][], format: 'csv' | 'json' | 'tsv'): string;

  /**
   * Check whether a path ends in an extension that Obsidian can open.
   *
   * @param path - The path.
   * @param defaultExtension - An extension that counts too.
   * @returns Whether it does.
   */
  hasKnownExtension(path: string, defaultExtension: string): boolean;

  /**
   * Initialize the CLI handler, registering the global `handleCli` function.
   */
  init(): void;

  /**
   * Register a CLI command handler.
   *
   * @param id - The command identifier.
   * @param description - Description shown in help.
   * @param flags - Flags accepted by this command, or `null` for none.
   * @param handler - The handler function.
   */
  registerHandler(
    id: string,
    description: string,
    flags: null | Record<string, CliFlag>,
    handler: (...args: unknown[]) => unknown
  ): void;

  /**
   * Try to resolve a file from CLI input parameters.
   *
   * @param params - Parameters for trying to resolve a file.
   * @param requireFile - Whether a file is required (throws if not found when `true`).
   * @returns The resolved file.
   */
  tryResolveFile(params: TryResolveFileParams, requireFile?: boolean): TFile;

  /**
   * Unregister a CLI command handler.
   *
   * @param id - The command identifier to unregister.
   * @param handler - Optional handler function to match before unregistering.
   */
  unregisterHandler(id: string, handler?: (...args: unknown[]) => unknown): void;
}
