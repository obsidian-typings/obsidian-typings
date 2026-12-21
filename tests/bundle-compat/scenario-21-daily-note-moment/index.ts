/**
 * Scenario 21: `DailyNotesPluginInstance.getDailyNote` takes an optional `Moment`.
 *
 * Obsidian's `getDailyNote(t)` does `t ??= window.moment()` and then `t.format(...)`, and its own callers
 * pass either a date input's `Moment` or nothing. The parameter used to be typed as the `moment` function
 * itself, so every caller passing a date had to cast.
 *
 * The `@ts-expect-error` asserts that the `moment` function is rejected.
 */

import type {
  moment,
  TFile
} from 'obsidian';
import type { DailyNotesPluginInstance } from 'obsidian-typings';

import 'obsidian-typings';

declare const dailyNotes: DailyNotesPluginInstance;
declare const date: moment.Moment;
declare const momentFunction: typeof moment;

async function getDailyNotes(): Promise<void> {
  const _forDate: null | TFile | undefined = await dailyNotes.getDailyNote(date);
  const _forToday: null | TFile | undefined = await dailyNotes.getDailyNote();
  // @ts-expect-error -- the parameter is a `Moment`, not the `moment` function.
  await dailyNotes.getDailyNote(momentFunction);
  void _forDate;
  void _forToday;
}
void getDailyNotes;
