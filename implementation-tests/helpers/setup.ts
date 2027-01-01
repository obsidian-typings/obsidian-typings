/**
 * @file
 *
 * Setup of each test file: opens a note, and hands the implementations the host plugin loaded to every `evalInObsidian` callback, as
 * `lib.implementations` and, by name, as `lib.constructorGetters`.
 */

import type { Plugin } from 'obsidian';

import {
  evalInObsidian,
  registerLibResolver
} from 'obsidian-integration-testing';
import { beforeAll } from 'vitest';

import type { Implementations } from './implementations.ts';

interface HostPlugin extends Plugin {
  readonly implementations: Implementations;
}

registerLibResolver(() => {
  // The resolver is serialized, so it cannot import `HOST_PLUGIN_ID`, and it gets no argument with the app.
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- See above.
  const hostPlugin = globalThis.app.plugins.plugins['implementations-host'] as HostPlugin;
  return {
    constructorGetters: hostPlugin.implementations,
    implementations: hostPlugin.implementations
  };
});

/*
 * In a vault nobody has worked in yet no tab was ever active, and the app then finds no tab group for a new tab. The
 * files run in any order, so each one starts with a note open rather than rely on the one before it.
 */
beforeAll(async () => {
  await evalInObsidian({
    async callback({ app }) {
      await app.workspace.openLinkText('links.md', '');
    }
  });
});
