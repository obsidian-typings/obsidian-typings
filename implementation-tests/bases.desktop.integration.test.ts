import { evalInObsidian } from 'obsidian-integration-testing';
import {
  describe,
  expect,
  it
} from 'vitest';

const TASK_PATHS = new Set(['tasks/one.md', 'tasks/two.md']);

describe('evaluateBaseHeadless', () => {
  it('should return the entries of a base given by its path or its file', async () => {
    const { byFile, byPath } = await evalInObsidian({
      async callback({ app, lib }) {
        const { evaluateBaseHeadless } = lib.implementations;
        const file = app.vault.getFileByPath('tasks.base');
        if (!file) {
          throw new Error('The test vault has no tasks.base.');
        }
        const entriesByFile = await evaluateBaseHeadless(app, file);
        const entriesByPath = await evaluateBaseHeadless(app, 'tasks.base');
        return { byFile: entriesByFile.map((entry) => entry.file.path), byPath: entriesByPath.map((entry) => entry.file.path) };
      }
    });

    expect(new Set(byFile)).toEqual(TASK_PATHS);
    expect(new Set(byPath)).toEqual(TASK_PATHS);
  });

  it('should take the file context of a base from the base itself', async () => {
    const paths = await evalInObsidian({
      async callback({ app, lib }) {
        const entries = await lib.implementations.evaluateBaseHeadless(app, 'self.base');
        return entries.map((entry) => entry.file.path);
      }
    });

    expect(paths).toEqual(['self.base']);
  });

  it('should take the file context of given content from the source path', async () => {
    const paths = await evalInObsidian({
      async callback({ app, lib }) {
        const entries = await lib.implementations.evaluateBaseHeadless(app, 'filters: file.path == this.file.path\n', 'tasks/two.md');
        return entries.map((entry) => entry.file.path);
      }
    });

    expect(paths).toEqual(['tasks/two.md']);
  });

  it('should refuse a path without a file, a file that is no base, and a file with a source path', async () => {
    const messages = await evalInObsidian({
      async callback({ app, lib }) {
        const { evaluateBaseHeadless } = lib.implementations;
        // The signature forbids a file with a source path, and only an untyped caller can pass both.
        const file: unknown = app.vault.getFileByPath('tasks.base');
        return [
          await getErrorMessage(async () => await evaluateBaseHeadless(app, 'missing.base')),
          await getErrorMessage(async () => await evaluateBaseHeadless(app, 'folder')),
          await getErrorMessage(async () => await evaluateBaseHeadless(app, 'links.md')),
          await getErrorMessage(async () => await evaluateBaseHeadless(app, file as string, 'links.md'))
        ];

        async function getErrorMessage(evaluate: () => Promise<unknown>): Promise<string> {
          try {
            await evaluate();
            return 'did not throw';
          } catch (error) {
            return (error as Error).message;
          }
        }
      }
    });

    expect(messages).toEqual([
      'No .base file exists at \'missing.base\'.',
      'No .base file exists at \'folder\'.',
      '\'links.md\' is not a .base file.',
      'Pass the .base file on its own, without a source path.'
    ]);
  });

  it('should open no tab', async () => {
    const { after, before } = await evalInObsidian({
      async callback({ app, lib }) {
        const layoutBefore = app.workspace.getLayout();
        await lib.implementations.evaluateBaseHeadless(app, 'tasks.base');
        return { after: app.workspace.getLayout(), before: layoutBefore };
      }
    });

    expect(after).toEqual(before);
  });

  it('should return entries whose values can be read after the render is gone', async () => {
    const values = await evalInObsidian({
      async callback({ app, lib }) {
        const entries = await lib.implementations.evaluateBaseHeadless(
          app,
          'filters: file.path == this.file.path\nformulas:\n  double: 21 * 2\n',
          'tasks/two.md'
        );
        return entries.map((entry) => [entry.getValue('file.name')?.toString(), entry.getValue('formula.double')?.toString()]);
      }
    });

    expect(values).toEqual([['two', '42']]);
  });

  it('should leave no element in the page', async () => {
    const addedElementCount = await evalInObsidian({
      async callback({ app, lib }) {
        const elementsBefore = new Set(Array.from(document.body.children));
        await lib.implementations.evaluateBaseHeadless(app, 'tasks.base');
        const addedElements = Array.from(document.body.children).filter((element) => !elementsBefore.has(element));
        for (const element of addedElements) {
          element.remove();
        }
        return addedElements.length;
      }
    });

    expect(addedElementCount).toBe(0);
  });
});

describe('getBasesControllerFromRender', () => {
  it('should return the controller of the base, and detach the render when a loaded component unloads', async () => {
    const result = await evalInObsidian({
      async callback({ app, lib, obsidianModule }) {
        const elementsBefore = new Set(Array.from(document.body.children));
        const component = new obsidianModule.Component();
        component.load();
        const controller = await lib.implementations.getBasesControllerFromRender(app, 'filters: file.hasTag("task")\n', 'links.md', component);
        await lib.waitUntil({
          message: 'the base did not finish its initial scan',
          predicate: () => !controller.initialScan
        });
        const elementCount = getAddedElementCount();
        const paths = Array.from(controller.results.keys(), (file) => file.path);
        component.unload();
        return { elementCount, elementCountAfterUnload: getAddedElementCount(), paths };

        function getAddedElementCount(): number {
          return Array.from(document.body.children).filter((element) => !elementsBefore.has(element)).length;
        }
      }
    });

    expect(new Set(result.paths)).toEqual(TASK_PATHS);
    expect(result.elementCount).toBe(1);
    expect(result.elementCountAfterUnload).toBe(0);
  });
});

describe('getBasesQueryConstructor', () => {
  it('should return a class whose fromString parses a base', async () => {
    const result = await evalInObsidian({
      async callback({ app, lib }) {
        const BasesQuery = await lib.implementations.getBasesQueryConstructor(app);
        const query = BasesQuery.fromString('formulas:\n  double: 1 + 1\nviews:\n  - type: table\n    name: First\n  - type: cards\n    name: Second\n');
        return {
          formulaNames: Object.keys(query.formulas),
          isInstance: query.constructor === BasesQuery,
          viewNames: query.views.map((view) => view.name)
        };
      }
    });

    expect(result).toEqual({ formulaNames: ['double'], isInstance: true, viewNames: ['First', 'Second'] });
  });
});
