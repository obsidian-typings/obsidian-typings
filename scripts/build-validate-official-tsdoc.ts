import {
  CliTaskResult,
  wrapCliTask
} from '@mnaoumov/typescript-dev-toolkit/cli-utils';

import {
  OFFICIAL_TSDOC_REVIEWS_PATH,
  readOfficialTsdocState
} from './helpers/official-tsdoc-files.ts';

await wrapCliTask(main);

function indent(text: string): string {
  return text.replaceAll('\n', '\n            ');
}

async function main(): Promise<CliTaskResult> {
  const { officialParts, openFindings, releasedPullRequestParts, staleIds, wronglyTaggedKeys } = await readOfficialTsdocState();

  for (const finding of openFindings) {
    console.error(`\n${finding.id}`);
    console.error(`  official: ${indent(finding.officialText)}`);
    console.error(`  typings:  ${finding.isAbsent ? '(nothing)' : indent(finding.typingsText)}`);
  }

  if (openFindings.length > 0) {
    console.error(`\n${String(openFindings.length)} part(s) of the official comments are not in the typings, or changed since they were reviewed.`);
    console.error('Add what is missing to the typings. If they already say the same in other words, run `npm run accept:official-tsdoc`.');
    console.error(`If the typings must not say it, add an exception with the reason to ${OFFICIAL_TSDOC_REVIEWS_PATH}. CONTRIBUTING.md has the rule.`);
  }

  reportList('The `obsidian` package declares these members, so tag them `@official`:', wronglyTaggedKeys);
  reportList(`These records in ${OFFICIAL_TSDOC_REVIEWS_PATH} match no difference any more. Run \`npm run accept:official-tsdoc\` to remove them:`, staleIds);
  reportList('The `obsidian` package now has these pull request texts. Run `npm run accept:official-tsdoc` to remove them:', releasedPullRequestParts);

  if (openFindings.length + wronglyTaggedKeys.length + releasedPullRequestParts.length + staleIds.length > 0) {
    return CliTaskResult.Failure();
  }

  console.log(`Compared ${String(officialParts.length)} parts of the official comments: the typings hold each part they redeclare, or the difference is reviewed.`);
  return CliTaskResult.Success();
}

function reportList(title: string, items: readonly string[]): void {
  if (items.length === 0) {
    return;
  }

  console.error(`\n${title}`);
  for (const item of items) {
    console.error(`  ${item}`);
  }
}
