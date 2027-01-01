/**
 * @file
 *
 * Setup of each test file: hands the implementations the host plugin loaded to every `evalInObsidian` callback, as
 * `lib.implementations` and, by name, as `lib.constructorGetters`.
 */

import type { Plugin } from 'obsidian';

import { registerLibResolver } from 'obsidian-integration-testing';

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
