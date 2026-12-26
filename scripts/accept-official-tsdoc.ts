/**
 * @file
 *
 * Records the differences that a person has read and found to say the same thing.
 *
 * `npm run accept:official-tsdoc` accepts every open difference in wording, and drops the records that nothing uses.
 *
 * `npm run accept:official-tsdoc -- --pull-request <url> --declarations <obsidian.d.ts>` also records which parts the
 * pull request proposes, from the `obsidian.d.ts` of its head. The typings must already hold every one of them.
 */

import {
  CliTaskResult,
  wrapCliTask
} from '@mnaoumov/typescript-dev-toolkit/cli-utils';
import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

import type { OfficialTsdocPullRequest } from './helpers/official-tsdoc.ts';

import {
  readOfficialTsdocState,
  writeOfficialTsdocReviews
} from './helpers/official-tsdoc-files.ts';
import {
  compareOfficialTsdoc,
  getDocumentedDeclarations,
  getProposedParts,
  hashPart
} from './helpers/official-tsdoc.ts';

await wrapCliTask(main);

async function main(): Promise<CliTaskResult> {
  const { values } = parseArgs({
    options: {
      'declarations': { type: 'string' },
      'pull-request': { type: 'string' }
    }
  });
  const { declarations: declarationsPath, 'pull-request': url } = values;

  if ((declarationsPath === undefined) !== (url === undefined)) {
    throw new Error('Pass --pull-request and --declarations together.');
  }

  const state = await readOfficialTsdocState();
  const absentFindings = state.openFindings.filter((finding) => finding.isAbsent);
  const rewordedFindings = state.openFindings.filter((finding) => !finding.isAbsent);
  const staleIds = new Set(state.staleIds);
  const releasedParts = new Set(state.releasedPullRequestParts);
  let pendingPullRequests: OfficialTsdocPullRequest[] = state.reviews.pendingPullRequests
    .map((pullRequest) => ({
      parts: Object.fromEntries(Object.entries(pullRequest.parts).filter(([id]) => !releasedParts.has(`${pullRequest.url}: ${id}`))),
      url: pullRequest.url
    }))
    .filter((pullRequest) => Object.keys(pullRequest.parts).length > 0);

  if (declarationsPath !== undefined && url !== undefined) {
    const proposedDeclarations = getDocumentedDeclarations(await readFile(declarationsPath, 'utf-8'));
    const proposedParts = getProposedParts({ officialParts: state.officialParts, proposedDeclarations });
    const proposedIds = new Set(proposedParts.map(({ id }) => id));
    const missingFindings = compareOfficialTsdoc({ officialDeclarations: proposedDeclarations, typingsDeclarations: state.typingsDeclarations })
      .filter((finding) => proposedIds.has(finding.id));

    if (missingFindings.length > 0) {
      console.error(`The typings do not hold these parts of ${url} yet:`);
      for (const finding of missingFindings) {
        console.error(`  ${finding.id}: ${finding.officialText}`);
      }
      return CliTaskResult.Failure();
    }

    const parts = Object.fromEntries(proposedParts.map(({ id, part }) => [id, hashPart(part.text)]));
    pendingPullRequests = [...pendingPullRequests.filter((pending) => pending.url !== url), { parts, url }];
    console.log(`Recorded ${String(proposedParts.length)} part(s) of ${url}.`);
  }

  await writeOfficialTsdocReviews({
    exceptions: state.reviews.exceptions.filter((exception) => !staleIds.has(exception.id)),
    pendingPullRequests,
    reworded: {
      ...Object.fromEntries(Object.entries(state.reviews.reworded).filter(([id]) => !staleIds.has(id))),
      ...Object.fromEntries(rewordedFindings.map((finding) => [finding.id, finding.hash]))
    }
  });

  console.log(`Accepted ${String(rewordedFindings.length)} difference(s) in wording, and dropped ${String(staleIds.size + releasedParts.size)} unused record(s).`);

  if (absentFindings.length === 0) {
    return CliTaskResult.Success();
  }

  console.error('The typings say nothing in place of these official parts, so there is no wording to accept:');
  for (const finding of absentFindings) {
    console.error(`  ${finding.id}`);
  }
  return CliTaskResult.Failure();
}
