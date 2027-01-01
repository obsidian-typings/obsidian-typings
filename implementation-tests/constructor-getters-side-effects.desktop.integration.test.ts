import type {
  App,
  WorkspaceLeaf
} from 'obsidian';

import { evalInObsidian } from 'obsidian-integration-testing';
import {
  beforeEach,
  describe,
  expect,
  it
} from 'vitest';

import type { ConstructorGetter } from './helpers/implementations.ts';

describe('constructor getters', () => {
  beforeEach(async () => {
    await evalInObsidian({
      async callback({ app }) {
        const file = app.vault.getFileByPath('links.md');
        if (!file) {
          throw new Error('The test vault has no links.md.');
        }
        await app.workspace.getLeaf().openFile(file);
        // Only now: the app replaces the last tab it closes with another empty one.
        app.workspace.detachLeavesOfType('empty');
      }
    });
  });

  it('should leave the open tabs and the active one as they were', async () => {
    const { after, before } = await evalInObsidian({
      callback: async ({ app, callGetters, lib }) => {
        const { workspace } = app;
        const stateBefore = readState();
        await callGetters(lib.constructorGetters, app);
        return { after: readState(), before: stateBefore };

        function readState(): unknown {
          // eslint-disable-next-line @typescript-eslint/no-deprecated -- No other member says which leaf is active, whatever its view.
          return { activeLeafId: workspace.activeLeaf?.id, layout: workspace.getLayout() };
        }
      },
      input: { callGetters: callEveryGetter }
    });

    expect(after).toEqual(before);
  });

  // `createLeafInTabGroup()` returns the most recent tab itself when that tab is empty, so a getter must not take its leaf from there.
  it('should not close an empty tab the user has open', async () => {
    const isTabOpen = await evalInObsidian({
      callback: async ({ app, callGetters, lib }) => {
        const leaf = app.workspace.getLeaf('tab');
        await callGetters(lib.constructorGetters, app);
        return app.workspace.getLeafById(leaf.id) === leaf;
      },
      input: { callGetters: callEveryGetter }
    });

    expect(isTabOpen).toBe(true);
  });

  it('should create a view when no tab is open', async () => {
    const { constructorTypes, isTabOpen } = await evalInObsidian({
      callback({ app, lib }) {
        const leaves: WorkspaceLeaf[] = [];
        app.workspace.iterateRootLeaves((leaf) => {
          leaves.push(leaf);
        });
        for (const leaf of leaves) {
          leaf.detach();
        }
        // All in one go: the app soon opens an empty tab in place of the last one.
        return {
          constructorTypes: [
            typeof lib.implementations.getViewConstructorByViewType(app, lib.implementations.ViewType.FileExplorer),
            typeof lib.implementations.getObsidianSearchQueryConstructor(app)
          ],
          isTabOpen: app.workspace.getMostRecentLeaf() !== null
        };
      }
    });

    expect(isTabOpen).toBe(false);
    expect(constructorTypes).toEqual(['function', 'function']);
  });

  // `getBasesQueryConstructor` unloads a component it never loaded, which does nothing, so its render stays.
  it.fails('should leave no element in the page', async () => {
    const addedElements = await evalInObsidian({
      callback: async ({ app, callGetters, lib }) => {
        const elementsBefore = new Set(Array.from(document.body.children));
        await callGetters(lib.constructorGetters, app);
        return Array.from(document.body.children)
          // A library the app loads on first use, such as Pixi for the graph, stays loaded.
          .filter((element) => !elementsBefore.has(element) && element.tagName !== 'SCRIPT')
          .map((element) => element.outerHTML);
      },
      input: { callGetters: callEveryGetter }
    });

    expect(addedElements).toEqual([]);
  });
});

/**
 * Calls every constructor getter, and goes on after one that throws: that one must clean up too.
 *
 * It is serialized into Obsidian, so it uses nothing from this module.
 */
async function callEveryGetter(getters: Readonly<Partial<Record<string, ConstructorGetter>>>, app: App): Promise<void> {
  for (const [name, getter] of Object.entries(getters)) {
    if (!/^get\w+Constructor$/.test(name)) {
      continue;
    }
    try {
      await getter?.(app);
    } catch {
      // Whether each getter works is the subject of another test.
    }
  }
}
