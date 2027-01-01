/**
 * @file
 *
 * One method of each class the app holds a single instance of, or none on desktop.
 *
 * The getter of such a class reads the constructor off that instance, so comparing the two would compare the getter
 * with itself. A method the class itself defines says that the member still holds what the typings say it holds.
 */

import type {
  CapacitorAdapter,
  Tasks,
  WorkspaceMobileDrawer
} from 'obsidian';

import type { AppMenuBarManager } from '../../src/obsidian/internals/AppMenuBarManager.d.ts';
import type { AppSetting } from '../../src/obsidian/internals/AppSetting.d.ts';
import type { Cli } from '../../src/obsidian/internals/cli/Cli.d.ts';
import type { Commands } from '../../src/obsidian/internals/commands/Commands.d.ts';
import type { CustomCSS } from '../../src/obsidian/internals/custom-css/CustomCSS.d.ts';
import type { DragManager } from '../../src/obsidian/internals/drag-manager/DragManager.d.ts';
import type { EditorSuggests } from '../../src/obsidian/internals/EditorSuggests.d.ts';
import type { EmbedRegistry } from '../../src/obsidian/internals/embed-registry/EmbedRegistry.d.ts';
import type { FoldManager } from '../../src/obsidian/internals/FoldManager.d.ts';
import type { FrameDom } from '../../src/obsidian/internals/FrameDom.d.ts';
import type { HotkeyManager } from '../../src/obsidian/internals/hotkey-manager/HotkeyManager.d.ts';
import type { InternalPlugins } from '../../src/obsidian/internals/internal-plugins/InternalPlugins.d.ts';
import type { MetadataTypeManager } from '../../src/obsidian/internals/metadata-type-manager/MetadataTypeManager.d.ts';
import type { Plugins } from '../../src/obsidian/internals/plugins/Plugins.d.ts';
import type { RecentFileTracker } from '../../src/obsidian/internals/RecentFileTracker.d.ts';
import type { ShareReceiver } from '../../src/obsidian/internals/ShareReceiver.d.ts';
import type { StatusBar } from '../../src/obsidian/internals/StatusBar.d.ts';
import type { ViewRegistry } from '../../src/obsidian/internals/view-registry/ViewRegistry.d.ts';
import type { WorkspaceProtocolHandler } from '../../src/obsidian/internals/workspace/WorkspaceProtocolHandler.d.ts';

type OwnMethods = {
  readonly [ClassName in keyof SingleInstanceClasses]: keyof SingleInstanceClasses[ClassName] & string;
};

interface SingleInstanceClasses {
  readonly AppMenuBarManager: AppMenuBarManager;
  readonly AppSetting: AppSetting;
  readonly CapacitorAdapter: CapacitorAdapter;
  readonly Cli: Cli;
  readonly Commands: Commands;
  readonly CustomCSS: CustomCSS;
  readonly DragManager: DragManager;
  readonly EditorSuggests: EditorSuggests;
  readonly EmbedRegistry: EmbedRegistry;
  readonly FoldManager: FoldManager;
  readonly FrameDom: FrameDom;
  readonly HotkeyManager: HotkeyManager;
  readonly InternalPlugins: InternalPlugins;
  readonly MetadataTypeManager: MetadataTypeManager;
  readonly Plugins: Plugins;
  readonly RecentFileTracker: RecentFileTracker;
  readonly ShareReceiver: ShareReceiver;
  readonly StatusBar: StatusBar;
  readonly Tasks: Tasks;
  readonly ViewRegistry: ViewRegistry;
  readonly WorkspaceMobileDrawer: WorkspaceMobileDrawer;
  readonly WorkspaceProtocolHandler: WorkspaceProtocolHandler;
}

/**
 * The method each class is recognized by, by class name.
 */
export const OWN_METHODS: OwnMethods = {
  AppMenuBarManager: 'updateViewState',
  AppSetting: 'addSettingTab',
  // Only a mobile vault has an instance. The class is in the same bundle on desktop, so this needs no Android device.
  CapacitorAdapter: 'getFullPath',
  Cli: 'registerHandler',
  Commands: 'executeCommandById',
  CustomCSS: 'loadSnippets',
  DragManager: 'onDragStart',
  EditorSuggests: 'isShowingSuggestion',
  EmbedRegistry: 'getEmbedCreator',
  FoldManager: 'savePath',
  FrameDom: 'updateTitle',
  HotkeyManager: 'getDefaultHotkeys',
  InternalPlugins: 'getEnabledPluginById',
  MetadataTypeManager: 'getAssignedWidget',
  Plugins: 'loadManifests',
  RecentFileTracker: 'getLastOpenFiles',
  // The desktop app creates it too, and only mobile gives it work.
  ShareReceiver: 'handleShareText',
  StatusBar: 'registerStatusBarItem',
  // The app makes one only while it quits.
  Tasks: 'addPromise',
  ViewRegistry: 'getViewCreatorByType',
  // Only the mobile layout has an instance.
  WorkspaceMobileDrawer: 'openDocked',
  WorkspaceProtocolHandler: 'dispatch'
};
