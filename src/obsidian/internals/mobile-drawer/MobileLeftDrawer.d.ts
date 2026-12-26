import type {
  Debouncer,
  Workspace,
  WorkspaceMobileDrawer
} from 'obsidian';

import type { ControlButton } from '../controls/ControlButton.d.ts';
import type { ControlButtonChoice } from '../controls/ControlButtonChoice.d.ts';
import type { MobileVault } from './MobileVault.d.ts';

/**
 * The left mobile drawer, whose header shows the vault. On mobile, it is the {@link obsidian#Workspace.leftSplit}.
 *
 * @public
 * @unofficial
 */
export interface MobileLeftDrawer extends WorkspaceMobileDrawer {
  /** The element that shows the number of files and folders. */
  fileCountEl: HTMLDivElement;

  /** Debounced {@link MobileLeftDrawer.updateInfo}, called when a file is created or deleted. */
  requestUpdateInfo: Debouncer<[], void>;

  /** The button that shows the name of the vault and offers the others. */
  vaultButton: ControlButton;

  /** The options of {@link MobileLeftDrawer.vaultButton}: the recent vaults, "Manage vaults" and "Settings". */
  vaultOptions: ControlButtonChoice[];

  /** The vaults on the device. Empty until they are read. */
  vaults: MobileVault[];

  /**
   * Constructor.
   *
   * To extract the constructor type, use {@link ExtractConstructor | ExtractConstructor\<MobileLeftDrawer\>}.
   *
   * @param workspace - The workspace.
   * @param id - The id of the drawer. A new one is generated when it is left out.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor4__?(workspace: Workspace, id?: string): this;

  /** Show the current number of files and folders. */
  updateInfo(): void;
}
