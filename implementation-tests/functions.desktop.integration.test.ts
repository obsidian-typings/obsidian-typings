import type { Workspace } from 'obsidian';

import { evalInObsidian } from 'obsidian-integration-testing';
import {
  describe,
  expect,
  it
} from 'vitest';

/**
 * What the app puts in `Workspace.onLayoutReadyCallbacks` for each `onLayoutReady` call.
 */
interface QueuedCallback {
  readonly callback: () => unknown;
}

describe('parentFolderPath', () => {
  it('should return the path of the parent the app gives each file and folder', async () => {
    const { actual, expected } = await evalInObsidian({
      callback({ app, lib }) {
        const files = app.vault.getAllLoadedFiles().filter((file) => !file.path.endsWith('/'));
        return {
          actual: files.map((file) => [file.path, lib.implementations.parentFolderPath(file.path)]),
          expected: files.map((file) => [file.path, file.parent?.path])
        };
      }
    });

    expect(actual).toEqual(expected);
    expect(actual).toContainEqual(['folder/nested.md', 'folder']);
    expect(actual).toContainEqual(['links.md', '/']);
  });
});

describe('createTFileInstance', () => {
  it('should return the file the vault has', async () => {
    const isVaultFile = await evalInObsidian({
      callback: ({ app, lib }) => lib.implementations.createTFileInstance(app, 'folder/nested.md') === app.vault.getFileByPath('folder/nested.md')
    });

    expect(isVaultFile).toBe(true);
  });

  it('should create a deleted file with its chain of folders when the vault has none of them', async () => {
    const result = await evalInObsidian({
      async callback({ app, lib, obsidianModule }) {
        const file = lib.implementations.createTFileInstance(app, 'missing/deep/note.txt');
        const ancestors = [file.parent, file.parent?.parent];
        return {
          ancestorPaths: ancestors.map((folder) => folder?.path),
          areAncestorsDeleted: ancestors.map((folder) => folder?.deleted),
          areAncestorsFolders: ancestors.map((folder) => folder instanceof obsidianModule.TFolder),
          basename: file.basename,
          extension: file.extension,
          isDeleted: file.deleted,
          isFile: file instanceof obsidianModule.TFile,
          isInVault: app.vault.getAbstractFileByPath('missing') !== null || app.vault.getAbstractFileByPath(file.path) !== null,
          isOnDisk: await app.vault.adapter.exists('missing'),
          isTopParentRoot: file.parent?.parent?.parent === app.vault.getRoot(),
          isVaultOfApp: file.vault === app.vault,
          name: file.name,
          path: file.path
        };
      }
    });

    expect(result).toEqual({
      ancestorPaths: ['missing/deep', 'missing'],
      areAncestorsDeleted: [true, true],
      areAncestorsFolders: [true, true],
      basename: 'note',
      extension: 'txt',
      isDeleted: true,
      isFile: true,
      isInVault: false,
      isOnDisk: false,
      isTopParentRoot: true,
      isVaultOfApp: true,
      name: 'note.txt',
      path: 'missing/deep/note.txt'
    });
  });

  it('should put a missing file in the folder the vault has, and leave that folder as it was', async () => {
    const result = await evalInObsidian({
      callback({ app, lib }) {
        const folder = app.vault.getFolderByPath('folder');
        const file = lib.implementations.createTFileInstance(app, 'folder/missing.md');
        return {
          childPaths: folder?.children.map((child) => child.path),
          isFolderDeleted: folder?.deleted,
          isParentOfVault: file.parent === folder
        };
      }
    });

    expect(result).toEqual({ childPaths: ['folder/nested.md'], isFolderDeleted: false, isParentOfVault: true });
  });
});

describe('createTFolderInstance', () => {
  it('should return the folder the vault has, the root included', async () => {
    const result = await evalInObsidian({
      callback: ({ app, lib }) => ({
        isRoot: lib.implementations.createTFolderInstance(app, '/') === app.vault.getRoot(),
        isVaultFolder: lib.implementations.createTFolderInstance(app, 'folder') === app.vault.getFolderByPath('folder')
      })
    });

    expect(result).toEqual({ isRoot: true, isVaultFolder: true });
  });

  it('should create a deleted folder in the one the vault has', async () => {
    const result = await evalInObsidian({
      async callback({ app, lib, obsidianModule }) {
        const folder = lib.implementations.createTFolderInstance(app, 'folder/missing');
        return {
          isDeleted: folder.deleted,
          isFolder: folder instanceof obsidianModule.TFolder,
          isInVault: app.vault.getAbstractFileByPath(folder.path) !== null,
          isOnDisk: await app.vault.adapter.exists(folder.path),
          isParentOfVault: folder.parent === app.vault.getFolderByPath('folder'),
          name: folder.name,
          path: folder.path
        };
      }
    });

    expect(result).toEqual({
      isDeleted: true,
      isFolder: true,
      isInVault: false,
      isOnDisk: false,
      isParentOfVault: true,
      name: 'missing',
      path: 'folder/missing'
    });
  });
});

describe('isLayoutReady and onLayoutReadyEx', () => {
  it('should run the callback at once, with the workspace, when the layout is ready', async () => {
    const result = await evalInObsidian({
      callback({ app: { workspace }, lib }) {
        const received: unknown[] = [];
        lib.implementations.onLayoutReadyEx(workspace, (readyWorkspace) => {
          received.push(readyWorkspace);
        });
        return {
          areWorkspaces: received.map((value) => value === workspace),
          isReady: lib.implementations.isLayoutReady(workspace)
        };
      }
    });

    expect(result).toEqual({ areWorkspaces: [true], isReady: true });
  });

  it('should queue the callback while the layout is not ready', async () => {
    const result = await evalInObsidian({
      callback({ app, lib }) {
        // The workspace as it is before its layout loads, without touching the one on the screen.
        const queue: QueuedCallback[] = [];
        const workspace = Object.create(app.workspace, {
          layoutReady: { value: false },
          onLayoutReadyCallbacks: { value: queue }
        }) as Workspace;
        const received: unknown[] = [];

        lib.implementations.onLayoutReadyEx(workspace, (readyWorkspace) => {
          received.push(readyWorkspace);
        });
        const callCountBefore = received.length;
        const isReady = lib.implementations.isLayoutReady(workspace);
        for (const { callback } of queue) {
          callback();
        }

        return { areWorkspaces: received.map((value) => value === workspace), callCountBefore, isReady };
      }
    });

    expect(result).toEqual({ areWorkspaces: [true], callCountBefore: 0, isReady: false });
  });
});

describe('library loaders', () => {
  it('should each resolve to the library the app puts on the window', async () => {
    const result = await evalInObsidian({
      async callback({ lib }) {
        const { loadMermaid, loadPdfJs, loadPrism } = lib.implementations;
        const mermaid = await loadMermaid();
        const pdfJs = await loadPdfJs();
        const prism = await loadPrism();
        return {
          isMermaid: mermaid === globalThis.mermaid && typeof mermaid.render === 'function',
          isPdfJs: pdfJs === globalThis.pdfjsLib && typeof pdfJs.getDocument === 'function',
          isPrism: prism === globalThis.Prism && typeof prism.highlight === 'function'
        };
      }
    });

    expect(result).toEqual({ isMermaid: true, isPdfJs: true, isPrism: true });
  });
});
