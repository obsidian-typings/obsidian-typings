/**
 * @file
 *
 * The types of what the host plugin exposes, as the tests see it in the `lib` bag.
 *
 * Each function is typed from its own source file. The generated `index.ts` of the implementations would be shorter,
 * but it does not exist in a fresh checkout, where `lint` and `build:compile` run before it is generated.
 */

import type { App } from 'obsidian';

import type { UniqueArrayMultimapImpl } from '../../src/obsidian/implementations/classes/UniqueArrayMultimapImpl.ts';
import type { FileExtension } from '../../src/obsidian/implementations/constants/FileExtension.ts';
import type { InternalPluginName } from '../../src/obsidian/implementations/constants/InternalPluginName.ts';
import type { ViewType } from '../../src/obsidian/implementations/constants/ViewType.ts';
import type { getObsidianSearchQueryConstructor } from '../../src/obsidian/implementations/constructors/internals/getObsidianSearchQueryConstructor.ts';
import type { getBasesQueryConstructor } from '../../src/obsidian/implementations/constructors/internals/internal-plugins/bases/getBasesQueryConstructor.ts';
import type { getViewConstructorByViewType } from '../../src/obsidian/implementations/constructors/internals/views/getViewConstructorByViewType.ts';
import type { createTFileInstance } from '../../src/obsidian/implementations/functions/createTFileInstance.ts';
import type { createTFolderInstance } from '../../src/obsidian/implementations/functions/createTFolderInstance.ts';
import type { evaluateBaseHeadless } from '../../src/obsidian/implementations/functions/evaluateBaseHeadless.ts';
import type { getBasesControllerFromRender } from '../../src/obsidian/implementations/functions/getBasesControllerFromRender.ts';
import type { loadMermaid } from '../../src/obsidian/implementations/functions/loadMermaid.ts';
import type { loadPdfJs } from '../../src/obsidian/implementations/functions/loadPdfJs.ts';
import type { loadPrism } from '../../src/obsidian/implementations/functions/loadPrism.ts';
import type { onLayoutReadyEx } from '../../src/obsidian/implementations/functions/onLayoutReadyEx.ts';
import type { getSearchMatcherGuards } from '../../src/obsidian/implementations/type-guards/getSearchMatcherGuards.ts';
import type { isEmbedCache } from '../../src/obsidian/implementations/type-guards/isEmbedCache.ts';
import type { isFrontmatterLinkCache } from '../../src/obsidian/implementations/type-guards/isFrontmatterLinkCache.ts';
import type { isLayoutReady } from '../../src/obsidian/implementations/type-guards/isLayoutReady.ts';
import type { isLinkCache } from '../../src/obsidian/implementations/type-guards/isLinkCache.ts';
import type { isReferenceCache } from '../../src/obsidian/implementations/type-guards/isReferenceCache.ts';
import type { parentFolderPath } from '../../src/obsidian/implementations/utils/PathUtils.ts';

/**
 * A constructor getter called by name. Those of the module's own exports take no argument and ignore the app.
 */
export type ConstructorGetter = (app: App) => unknown;

/**
 * The exports of `obsidian-typings/implementations` the tests call by their own type.
 */
export interface Implementations {
  readonly createTFileInstance: typeof createTFileInstance;
  readonly createTFolderInstance: typeof createTFolderInstance;
  readonly evaluateBaseHeadless: typeof evaluateBaseHeadless;
  readonly FileExtension: typeof FileExtension;
  readonly getBasesControllerFromRender: typeof getBasesControllerFromRender;
  readonly getBasesQueryConstructor: typeof getBasesQueryConstructor;
  readonly getObsidianSearchQueryConstructor: typeof getObsidianSearchQueryConstructor;
  readonly getSearchMatcherGuards: typeof getSearchMatcherGuards;
  readonly getViewConstructorByViewType: typeof getViewConstructorByViewType;
  readonly InternalPluginName: typeof InternalPluginName;
  readonly isEmbedCache: typeof isEmbedCache;
  readonly isFrontmatterLinkCache: typeof isFrontmatterLinkCache;
  readonly isLayoutReady: typeof isLayoutReady;
  readonly isLinkCache: typeof isLinkCache;
  readonly isReferenceCache: typeof isReferenceCache;
  readonly loadMermaid: typeof loadMermaid;
  readonly loadPdfJs: typeof loadPdfJs;
  readonly loadPrism: typeof loadPrism;
  readonly onLayoutReadyEx: typeof onLayoutReadyEx;
  readonly parentFolderPath: typeof parentFolderPath;
  readonly UniqueArrayMultimapImpl: typeof UniqueArrayMultimapImpl;
  readonly ViewType: typeof ViewType;
}

declare module 'obsidian-integration-testing' {
  interface Lib {
    /**
     * Every export of `obsidian-typings/implementations`, by name.
     */
    readonly constructorGetters: Readonly<Partial<Record<string, ConstructorGetter>>>;

    /**
     * The exports of `obsidian-typings/implementations`, typed.
     */
    readonly implementations: Implementations;
  }
}
