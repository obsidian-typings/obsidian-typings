import { evalInObsidian } from 'obsidian-integration-testing';
import {
  describe,
  expect,
  it
} from 'vitest';

describe('InternalPluginName', () => {
  it('should name every core plugin of the app, and no other', async () => {
    const { actual, expected } = await evalInObsidian({
      callback: ({ app, lib }) => ({
        actual: Object.values(lib.implementations.InternalPluginName),
        expected: Object.keys(app.internalPlugins.plugins)
      })
    });

    expect(new Set(actual)).toEqual(new Set(expected));
  });
});

describe('ViewType', () => {
  it('should name only view types the app registers, and the empty one', async () => {
    const unknownViewTypes = await evalInObsidian({
      callback: ({ app, lib }) => (Object.values(lib.implementations.ViewType) as string[]).filter((viewType) => !app.viewRegistry.getViewCreatorByType(viewType))
    });

    // The app creates the view of an empty tab by itself, so its type is not in the registry.
    expect(unknownViewTypes).toEqual(['empty']);
  });

  it('should name the view type of an empty tab', async () => {
    const { actual, expected } = await evalInObsidian({
      callback({ app, lib }) {
        const leaf = app.workspace.getLeaf('tab');
        const viewType = leaf.view.getViewType();
        leaf.detach();
        return { actual: lib.implementations.ViewType.Empty, expected: viewType };
      }
    });

    expect(actual).toBe(expected);
  });

  it('should name every view type the app registers', async () => {
    const missingViewTypes = await evalInObsidian({
      callback({ app, lib }) {
        const viewTypes = new Set(Object.values(lib.implementations.ViewType) as string[]);
        return Object.keys(app.viewRegistry.viewByType).filter((viewType) => !viewTypes.has(viewType));
      }
    });

    expect(missingViewTypes).toEqual([]);
  });
});

describe('FileExtension', () => {
  it('should name only extensions the app opens', async () => {
    const unknownExtensions = await evalInObsidian({
      callback: ({ app, lib }) => (Object.values(lib.implementations.FileExtension) as string[]).filter((extension) => !app.viewRegistry.getTypeByExtension(extension))
    });

    expect(unknownExtensions).toEqual([]);
  });

  it('should name every extension the app opens', async () => {
    const missingExtensions = await evalInObsidian({
      callback({ app, lib }) {
        const extensions = new Set(Object.values(lib.implementations.FileExtension) as string[]);
        return Object.keys(app.viewRegistry.typeByExtension).filter((extension) => !extensions.has(extension));
      }
    });

    expect(missingExtensions).toEqual([]);
  });
});
