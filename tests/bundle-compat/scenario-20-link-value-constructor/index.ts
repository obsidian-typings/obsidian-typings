/**
 * Scenario 20: the real constructors of `LinkValue` and `UrlValue`.
 *
 * `obsidian.d.ts` declares only the inherited `StringValue(value)` constructor. The shipped classes take a
 * display `Value`, never a string: they compare it with `Value.equals` and render it with its own
 * `renderTo`. The static `LinkValue.fromReference` is not declared there at all.
 *
 * Each `@ts-expect-error` asserts that a string display value is rejected.
 */

import type {
  App,
  LinkCache
} from 'obsidian';

import 'obsidian-typings';
import {
  LinkValue,
  NumberValue,
  StringValue,
  Value
} from 'obsidian';
import {
  getLinkValueConstructor,
  getUrlValueConstructor
} from 'obsidian-typings/implementations';

declare const app: App;
declare const linkCache: LinkCache;

const LinkValueConstructor = getLinkValueConstructor();
const UrlValueConstructor = getUrlValueConstructor();

// === A display value is optional, `null`, or any `Value` ===
const _link: LinkValue = new LinkValueConstructor(app, 'Target', 'Source.md', new StringValue('Display'));
void new LinkValueConstructor(app, 'Target', 'Source.md');
void new LinkValueConstructor(app, 'Target', 'Source.md', null);
void new LinkValueConstructor(app, 'Target', 'Source.md', new NumberValue(1));
void new UrlValueConstructor('https://example.com', new StringValue('Display'));

// @ts-expect-error -- A display value is a `Value`, not a string.
void new LinkValueConstructor(app, 'Target', 'Source.md', 'Display');
// @ts-expect-error -- A display value is a `Value`, not a string.
void new UrlValueConstructor('https://example.com', 'Display');

// === The stored display value reads back as it was passed ===
const _display: null | Value = _link.display;
void _display;

// === The static factory core uses for metadata-cache references ===
const _fromReference: LinkValue = LinkValue.fromReference(app, 'Source.md', linkCache);
void _fromReference;
