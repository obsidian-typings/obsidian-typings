/**
 * @file
 *
 * The objects the constructor getters are checked against: for each class, a live object the running app made.
 */

import type {
  App,
  ConfirmationButton,
  MenuItem,
  WorkspaceLeaf
} from 'obsidian';
// eslint-disable-next-line import-x/no-namespace -- The type of the whole module, which the callback gets as an argument.
import type * as Obsidian from 'obsidian';
import type { Lib } from 'obsidian-integration-testing';

import type { BasesView } from '../../src/obsidian/internals/internal-plugins/bases/BasesView.d.ts';
import type { FileExplorerView } from '../../src/obsidian/internals/internal-plugins/file-explorer/FileExplorerView.d.ts';

/**
 * One live object for each class name.
 */
export interface ConstructorSamples {
  /**
   * Objects of a subclass, for the classes the app never instantiates directly.
   */
  readonly derived: Readonly<Record<string, unknown>>;

  /**
   * Objects of the class itself.
   */
  readonly exact: Readonly<Record<string, unknown>>;
}

/**
 * What {@link createConstructorSamples} needs from an `evalInObsidian` callback.
 */
export interface CreateConstructorSamplesParams {
  readonly app: App;
  readonly lib: Lib;
  readonly obsidianModule: typeof Obsidian;
}

/**
 * Collects a live object of each class a constructor getter returns.
 *
 * An object comes from the place the app keeps or creates it, never from the getter under test. It runs inside
 * Obsidian, so it uses nothing from this module.
 *
 * Never `await` one of these objects, or return one from an async function on its own: an Obsidian component has a
 * `then` method that calls back with the component itself, so the promise machinery unwraps it forever and the page
 * hangs.
 */
export async function createConstructorSamples(params: CreateConstructorSamplesParams): Promise<ConstructorSamples> {
  const { app, lib, obsidianModule } = params;
  const { workspace } = app;

  const markdownView = await openFile('links.md', obsidianModule.MarkdownView);

  return {
    derived: {
      ...collectBaseClasses(),
      EditableFileView: markdownView,
      Editor: markdownView.editor,
      FuzzySuggestModal: app.internalPlugins.plugins['command-palette'].instance.modal,
      MarkdownRenderChild: markdownView.previewMode,
      MarkdownRenderer: markdownView.previewMode,
      SettingTab: app.setting.settingTabs[0]
    },
    exact: {
      ...collectAppMembers(),
      ...collectSettingComponents(),
      ...collectUiObjects(),
      ...(await collectBasesObjects()),
      ...(await collectViews()),
      ...(await collectWorkspaceItems()),
      MarkdownPreviewRenderer: markdownView.previewMode.renderer,
      MarkdownPreviewView: markdownView.previewMode,
      MarkdownView: markdownView,
      ObsidianSearchQuery: compileSearchQuery()
    }
  };

  function collectAppMembers(): Record<string, unknown> {
    return {
      App: app,
      FileManager: app.fileManager,
      FileSystemAdapter: app.vault.adapter,
      InternalPlugin: app.internalPlugins.plugins.sync,
      Keymap: app.keymap,
      MetadataCache: app.metadataCache,
      // The getter reads the class off this very object, so what the typings say it holds is checked too.
      ObsidianDOM: app.dom.horizontalMainContainerEl instanceof HTMLElement ? app.dom : null,
      RenderContext: app.renderContext,
      Scope: app.scope,
      SecretStorage: app.secretStorage,
      TFile: app.vault.getFileByPath('links.md'),
      TFolder: app.vault.getFolderByPath('folder'),
      Vault: app.vault,
      Workspace: workspace
    };
  }

  function collectBaseClasses(): Record<string, unknown> {
    const { SearchComponent: searchComponent } = collectSettingComponents();
    return {
      AbstractTextComponent: searchComponent,
      BaseComponent: searchComponent,
      Component: new obsidianModule.Menu(),
      Events: app.vault,
      Modal: app.setting,
      NotNullValue: new obsidianModule.StringValue('value'),
      TAbstractFile: app.vault.getRoot(),
      Value: new obsidianModule.StringValue('value'),
      ValueComponent: searchComponent,
      WorkspaceContainer: workspace.rootSplit,
      WorkspaceItem: workspace.rootSplit,
      WorkspaceParent: workspace.rootSplit,
      WorkspaceSplit: workspace.rootSplit
    };
  }

  async function collectBasesObjects(): Promise<Record<string, unknown>> {
    const leaf = await openLeaf('values.base');
    const { controller } = leaf.view as BasesView;
    await lib.waitUntil({
      message: 'the base did not show its entry',
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- The view has no data until the first scan ends, whatever its type says.
      predicate: () => Boolean(controller.view?.data?.groupedData[0]?.entries[0])
    });

    const { config, data } = controller.view ?? {};
    const group = data?.groupedData[0];
    const entry = group?.entries[0];
    const valueClassNames = [
      'BooleanValue',
      'DateValue',
      'DurationValue',
      'FileValue',
      'HTMLValue',
      'IconValue',
      'ImageValue',
      'LinkValue',
      'ListValue',
      'NullValue',
      'NumberValue',
      'ObjectValue',
      'RegExpValue',
      'RelativeDateValue',
      'StringValue',
      'TagValue',
      'UrlValue'
    ];

    return {
      ...Object.fromEntries(valueClassNames.map((className) => [className, entry?.getValue(`formula.${className}`)])),
      BasesContext: controller.ctx,
      BasesEntry: entry,
      BasesEntryGroup: group,
      BasesQuery: controller.query,
      BasesQueryResult: data,
      BasesView: leaf.view,
      BasesViewConfig: config,
      QueryController: controller
    };
  }

  function collectSettingComponents(): Record<string, unknown> {
    const components: Record<string, unknown> = {};
    const setting = new obsidianModule.Setting(createDiv());
    setting
      .addButton((component) => {
        components['ButtonComponent'] = component;
      })
      .addColorPicker((component) => {
        components['ColorComponent'] = component;
      })
      .addDisplayValue((component) => {
        components['DisplayValueComponent'] = component;
      })
      .addDropdown((component) => {
        components['DropdownComponent'] = component;
      })
      .addExtraButton((component) => {
        components['ExtraButtonComponent'] = component;
      })
      .addMomentFormat((component) => {
        components['MomentFormatComponent'] = component;
      })
      .addProgressBar((component) => {
        components['ProgressBarComponent'] = component;
      })
      .addSearch((component) => {
        components['SearchComponent'] = component;
      })
      .addSlider((component) => {
        components['SliderComponent'] = component;
      })
      .addText((component) => {
        components['TextComponent'] = component;
      })
      .addTextArea((component) => {
        components['TextAreaComponent'] = component;
      })
      .addToggle((component) => {
        components['ToggleComponent'] = component;
      });
    components['SecretComponent'] = new obsidianModule.SecretComponent(app, createDiv());
    components['Setting'] = setting;
    components['SettingGroup'] = new obsidianModule.SettingGroup(createDiv());
    components['SettingPage'] = new (obsidianModule.SettingPage as new () => Obsidian.SettingPage)();
    return components;
  }

  function collectUiObjects(): Record<string, unknown> {
    let menuItem: MenuItem | undefined;
    const menu = new obsidianModule.Menu();
    menu.addItem((item) => {
      menuItem = item;
    });
    menu.addSeparator();

    let confirmationButton: ConfirmationButton | undefined;
    const confirmationModal = new obsidianModule.ConfirmationModal(app);
    confirmationModal.addButton((button) => {
      confirmationButton = button;
    });

    const hoverPopover = new obsidianModule.HoverPopover({ hoverPopover: null }, createDiv());
    hoverPopover.hide();

    const notice = new obsidianModule.Notice('');
    notice.hide();

    return {
      ConfirmationButton: confirmationButton,
      ConfirmationModal: confirmationModal,
      HoverPopover: hoverPopover,
      Menu: menu,
      MenuItem: menuItem,
      MenuSeparator: menu.items[1],
      Notice: notice
    };
  }

  /**
   * Opens a view of each type the way the app does, in one tab: from its file, or by its type.
   */
  async function collectViews(): Promise<Record<string, unknown>> {
    const views: Record<string, unknown> = {};
    const { ViewType } = lib.implementations;
    const leaf = workspace.getLeaf('tab');
    views['EmptyView'] = leaf.view;

    const viewsByType = [
      { className: 'AllPropertiesView', type: ViewType.AllProperties },
      { className: 'BacklinkView', type: ViewType.Backlink },
      { className: 'BookmarksView', type: ViewType.Bookmarks },
      { className: 'FileExplorerView', type: ViewType.FileExplorer },
      { className: 'FilePropertiesView', type: ViewType.FileProperties },
      { className: 'FootnotesView', type: ViewType.Footnotes },
      { className: 'GraphView', type: ViewType.Graph },
      { className: 'LocalGraphView', type: ViewType.LocalGraph },
      { className: 'OutgoingLinkView', type: ViewType.OutgoingLink },
      { className: 'OutlineView', type: ViewType.Outline },
      { className: 'ReleaseNotesView', type: ViewType.ReleaseNotes },
      { className: 'SearchView', type: ViewType.Search },
      { className: 'SyncView', type: ViewType.Sync },
      { className: 'TagView', type: ViewType.Tag },
      { className: 'WebviewerHistoryView', type: ViewType.WebviewerHistory },
      { className: 'WebviewerView', type: ViewType.Webviewer }
    ];
    for (const { className, type } of viewsByType) {
      await leaf.setViewState({ type });
      views[className] = getViewOfType(leaf, type);
    }

    const viewsByFile = [
      { className: 'AudioView', path: 'media/audio.mp3', type: ViewType.Audio },
      { className: 'CanvasView', path: 'media/board.canvas', type: ViewType.Canvas },
      { className: 'ImageView', path: 'media/image.png', type: ViewType.Image },
      { className: 'PdfView', path: 'media/document.pdf', type: ViewType.Pdf },
      { className: 'VideoView', path: 'media/video.mp4', type: ViewType.Video }
    ];
    for (const { className, path, type } of viewsByFile) {
      await leaf.openFile(getFile(path));
      views[className] = getViewOfType(leaf, type);
    }

    return views;
  }

  async function collectWorkspaceItems(): Promise<Record<string, unknown>> {
    const popoutLeaf = workspace.openPopoutLeaf();
    const workspaceWindow = popoutLeaf.getContainer();
    await lib.waitUntil({
      message: 'the popout window did not open',
      predicate: () => workspace.floatingSplit?.children.includes(workspaceWindow) ?? false
    });

    // The harness can take an open popout window for the window of the vault, and then every later test file fails.
    const popoutWindow = workspaceWindow.win;
    popoutLeaf.detach();
    await lib.waitUntil({
      message: 'the popout window did not close',
      predicate: () => popoutWindow.closed
    });

    const leaf = workspace.getLeaf('tab');
    return {
      WorkspaceFloating: workspace.floatingSplit,
      WorkspaceLeaf: leaf,
      WorkspaceLeafHistory: leaf.history,
      WorkspaceRibbon: workspace.leftRibbon,
      WorkspaceRoot: workspace.rootSplit,
      WorkspaceSidedock: workspace.leftSplit,
      WorkspaceTabs: leaf.parent,
      WorkspaceWindow: workspaceWindow
    };
  }

  /**
   * Types a filter into the file explorer of the left sidebar, which compiles it.
   */
  function compileSearchQuery(): unknown {
    const { ViewType } = lib.implementations;
    const view = workspace.getLeavesOfType(ViewType.FileExplorer)[0]?.view as FileExplorerView | undefined;
    view?.onSearchChanged('nested');
    const searchQuery = view?.searchQuery;
    view?.onSearchChanged('');
    return searchQuery;
  }

  function getFile(path: string): Obsidian.TFile {
    const file = app.vault.getFileByPath(path);
    if (!file) {
      throw new Error(`The test vault has no '${path}'.`);
    }
    return file;
  }

  /**
   * Returns `null` rather than throws, so a view that does not open fails the test of its own getter alone.
   */
  function getViewOfType(leaf: WorkspaceLeaf, type: string): null | Obsidian.View {
    return leaf.view.getViewType() === type ? leaf.view : null;
  }

  async function openFile<T extends Obsidian.View>(path: string, viewConstructor: new (...arguments_: never[]) => T): Promise<T> {
    const leaf = await openLeaf(path);
    if (!(leaf.view instanceof viewConstructor)) {
      throw new TypeError(`'${path}' opened in a view of type '${leaf.view.getViewType()}'.`);
    }
    return leaf.view;
  }

  async function openLeaf(path: string): Promise<WorkspaceLeaf> {
    const leaf = workspace.getLeaf('tab');
    await leaf.openFile(getFile(path));
    return leaf;
  }
}
