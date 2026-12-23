import test from 'node:test';
import assert from 'node:assert/strict';
import { CAMPUS_POLLS, MARGIN_SECRETS } from '../data/broadsheetData';
import {
  calculatePollResults,
  computeStudentArchetype,
  getSecretsProgress,
  recordDiscoveredSecret,
} from './broadsheetLogic';

test('computeStudentArchetype maps consistent answers to the matching student archetype', () => {
  const systems = computeStudentArchetype({
    'q-demo-night': 'bench',
    'q-tutorial': 'docs-first',
    'q-bug': 'isolate',
    'q-dream-compliment': 'comp-depth',
  });
  assert.equal(systems.id, 'systems-architect');
  assert.equal(systems.recommendedProjectId, 'proj-mini-kv-store');

  const sprinter = computeStudentArchetype({
    'q-demo-night': 'ship',
    'q-tutorial': 'tiny-tool',
    'q-bug': 'redesign',
    'q-dream-compliment': 'comp-speed',
  });
  assert.equal(sprinter.id, 'midnight-sprinter');
  assert.equal(sprinter.comicConfig.character, 'beanie');

  const crafter = computeStudentArchetype({
    'q-demo-night': 'polish',
    'q-tutorial': 'study-roles',
    'q-bug': 'redesign',
    'q-dream-compliment': 'comp-taste',
  });
  assert.equal(crafter.id, 'product-crafter');
});

test('calculatePollResults sums percentages to 100 and increments chosen option cleanly', () => {
  const poll = CAMPUS_POLLS[0];
  const before = calculatePollResults(poll, null);
  const sumBefore = before.options.reduce((acc, o) => acc + o.percentage, 0);
  assert.equal(sumBefore, 100);

  const chosenId = poll.options[1].id;
  const after = calculatePollResults(poll, chosenId);
  const sumAfter = after.options.reduce((acc, o) => acc + o.percentage, 0);
  assert.equal(sumAfter, 100);
  assert.equal(after.totalVotes, before.totalVotes + 1);
  assert.equal(after.options[1].isUserChoice, true);
  assert.equal(after.options[1].votes, before.options[1].votes + 1);
});

test('recordDiscoveredSecret deduplicates IDs and unlocks insider completion at 5/5', () => {
  let discovered: string[] = [];
  for (const secret of MARGIN_SECRETS) {
    discovered = recordDiscoveredSecret(discovered, secret.id);
  }
  // Duplicate click should not inflate count
  discovered = recordDiscoveredSecret(discovered, MARGIN_SECRETS[0].id);

  const progress = getSecretsProgress(discovered, MARGIN_SECRETS.length);
  assert.equal(progress.found, 5);
  assert.equal(progress.total, 5);
  assert.equal(progress.allFound, true);
  assert.equal(progress.percent, 100);
});
