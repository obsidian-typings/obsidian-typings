import {
  evalInObsidian,
  withMobileLayout
} from 'obsidian-integration-testing';
import {
  describe,
  expect,
  it
} from 'vitest';

import { OWN_METHODS } from './helpers/own-methods.ts';

const MOBILE_LAYOUT_TEST_TIMEOUT_IN_MILLISECONDS = 120_000;

describe('getWorkspaceMobileDrawerConstructor', () => {
  it('should throw in the desktop layout, which has no drawer', async () => {
    const message = await evalInObsidian({
      callback({ app, lib: { constructorGetters } }) {
        try {
          constructorGetters['getWorkspaceMobileDrawerConstructor']?.(app);
          return null;
        } catch (error) {
          return (error as Error).message;
        }
      }
    });

    expect(message).toContain('no mobile drawer');
  });

  // The switch to the mobile layout and the one back each reload the window.
  it('should return the class both drawers of the mobile layout extend', async () => {
    const result = await withMobileLayout({
      callback: () =>
        evalInObsidian({
          callback({ app, lib: { constructorGetters }, ownMethod }) {
            const { leftSplit, rightSplit } = app.workspace;
            const constructor = constructorGetters['getWorkspaceMobileDrawerConstructor']?.(app) as new () => object;
            return {
              hasOwnMethod: Object.hasOwn(constructor.prototype as object, ownMethod),
              isBaseOfLeftDrawer: leftSplit instanceof constructor,
              isBaseOfRightDrawer: rightSplit instanceof constructor
            };
          },
          input: { ownMethod: OWN_METHODS.WorkspaceMobileDrawer }
        })
    });

    expect(result).toEqual({ hasOwnMethod: true, isBaseOfLeftDrawer: true, isBaseOfRightDrawer: true });
  }, MOBILE_LAYOUT_TEST_TIMEOUT_IN_MILLISECONDS);
});
