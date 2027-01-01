import { readdirSync } from 'node:fs';
import { basename } from 'node:path';
import {
  ContextId,
  evalInObsidian
} from 'obsidian-integration-testing';
import {
  afterAll,
  beforeAll,
  describe,
  expect,
  it
} from 'vitest';

import type { ConstructorSamples } from './helpers/constructor-samples.ts';

import { createConstructorSamples } from './helpers/constructor-samples.ts';
import { OWN_METHODS } from './helpers/own-methods.ts';

interface SamplesContext {
  // eslint-disable-next-line typescript-dev-toolkit/readonly-interface-members -- The setup callback assigns it.
  samples: ConstructorSamples;
}

const CONSTRUCTORS_DIRECTORY = 'src/obsidian/implementations/constructors';
const GETTER_FILE_REG_EXP = /^get(?<ClassName>\w+)Constructor\.ts$/;

/**
 * The getters that are wrong today, with what is wrong. Each is expected to fail, so the test of a getter goes red
 * once the getter is corrected, and its entry here has to go.
 */
const KNOWN_DEFECTS: Readonly<Partial<Record<string, string>>> = {
  DisplayValueComponent: 'returns undefined, because the app does not export the class its typings declare',
  EmptyView: 'throws, because the app registers no view creator for the empty view',
  Tasks: 'returns undefined, because the app does not export the class its typings declare',
  WorkspaceMobileDrawer: 'returns undefined, because the app does not export the class its typings declare'
};

const classNames = readdirSync(CONSTRUCTORS_DIRECTORY, { recursive: true, withFileTypes: true })
  .map((entry) => GETTER_FILE_REG_EXP.exec(basename(entry.name))?.groups?.['ClassName'])
  .filter((className) => className !== undefined);

const contextId = new ContextId<SamplesContext>();

beforeAll(async () => {
  await evalInObsidian({
    async callback({ app, context, createSamples, lib, obsidianModule }) {
      context.samples = await createSamples({ app, lib, obsidianModule });
    },
    contextId,
    input: { createSamples: createConstructorSamples }
  });
});

afterAll(async () => {
  await contextId.dispose();
});

describe('constructor getters', () => {
  it('should each have a check here, and no check without a getter', async () => {
    const sampleClassNames = await evalInObsidian({
      callback: ({ context: { samples } }) => [...Object.keys(samples.exact), ...Object.keys(samples.derived)],
      contextId
    });
    const checkedClassNames = [...sampleClassNames, ...Object.keys(OWN_METHODS)];

    expect(new Set(checkedClassNames)).toEqual(new Set(classNames));
    expect(checkedClassNames).toHaveLength(classNames.length);
  });

  for (const className of classNames) {
    const defect = KNOWN_DEFECTS[className];
    const test = defect === undefined ? it : it.fails;

    test(`get${className}Constructor ${defect ?? 'should return the class of the live object'}`, async () => {
      const result = await evalInObsidian({
        async callback({ app, context: { samples }, getterName, lib: { constructorGetters }, name, obsidianModule, ownMethod }) {
          const constructor = await constructorGetters[getterName]?.(app);
          if (typeof constructor !== 'function') {
            return `returned ${String(constructor)}`;
          }

          if (ownMethod !== undefined) {
            return typeof Object.getOwnPropertyDescriptor(constructor.prototype as object, ownMethod)?.value === 'function' ? 'ok' : `has no ${ownMethod}()`;
          }

          const sample = samples.exact[name] ?? samples.derived[name];
          if (sample === undefined) {
            return 'has no live object to compare with';
          }

          if (Object.hasOwn(samples.exact, name)) {
            return (sample as object).constructor === constructor ? 'ok' : 'is not the class of the live object';
          }

          // Every class the app never instantiates itself is an export, so its name settles which base class it is.
          const isExport = new Map<string, unknown>(Object.entries(obsidianModule)).get(name) === constructor;
          return isExport && sample instanceof constructor ? 'ok' : 'is not a base class of the live object';
        },
        contextId,
        input: {
          getterName: `get${className}Constructor`,
          name: className,
          ownMethod: (OWN_METHODS as Partial<Record<string, string>>)[className]
        }
      });

      expect(result).toBe('ok');
    });
  }
});
