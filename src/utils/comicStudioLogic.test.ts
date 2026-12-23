import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_CHARACTERS,
  ALL_EXPRESSIONS,
  ALL_PAPERS,
  ALL_POSES,
  buildShareText,
  createSavedStrip,
  DEFAULT_STRIP_CONFIG,
  findHighlightSegments,
  generateSurpriseConfig,
  pickSmartHighlightWord,
  validateThoughtInput,
  WITTY_PROMPTS,
  wrapComicLines,
} from './comicStudioLogic';

test('validateThoughtInput rejects empty and overlong thoughts', () => {
  assert.ok(validateThoughtInput('   '));
  assert.ok(validateThoughtInput('a'.repeat(141)));
  assert.equal(validateThoughtInput('My code compiles on the first try. Suspicious.'), null);
});

test('pickSmartHighlightWord skips stop words and chooses a punchy word', () => {
  const picked = pickSmartHighlightWord('IF I OPEN 14 TABS, IT COUNTS AS RESEARCH.');
  assert.equal(picked, 'RESEARCH.');
});

test('findHighlightSegments splits thought case-insensitively', () => {
  const segs = findHighlightSegments('Coffee first, debugging later.', 'debugging');
  assert.deepEqual(segs, {
    before: 'Coffee first, ',
    match: 'debugging',
    after: ' later.',
  });
  assert.equal(findHighlightSegments('Coffee first.', 'missing'), null);
});

test('wrapComicLines wraps long thoughts within line and length bounds', () => {
  const lines = wrapComicLines(
    'PRETENDING THIS UNEXPECTED BUG IS ACTUALLY AN UNDOCUMENTED SENIOR FEATURE.',
    24,
    4
  );
  assert.ok(lines.length >= 2 && lines.length <= 4);
  assert.ok(lines.every((l) => l.length <= 24));
});

test('generateSurpriseConfig produces rich non-repeating combos across abundant pools', () => {
  assert.ok(WITTY_PROMPTS.length >= 30);
  assert.equal(ALL_CHARACTERS.length, 10);
  assert.equal(ALL_POSES.length, 10);
  assert.equal(ALL_EXPRESSIONS.length, 8);
  assert.equal(ALL_PAPERS.length, 6);

  let current = DEFAULT_STRIP_CONFIG;
  const recent: string[] = [current.thought];
  const seenThoughts = new Set<string>([current.thought]);

  for (let i = 0; i < 8; i++) {
    const next = generateSurpriseConfig(current, recent, () => ((i * 37 + 13) % 97) / 97);
    assert.notEqual(next.thought, current.thought);
    assert.notEqual(next.character, current.character);
    assert.notEqual(next.pose, current.pose);
    seenThoughts.add(next.thought);
    recent.push(next.thought);
    current = next;
  }

  assert.ok(seenThoughts.size >= 8);
});

test('createSavedStrip and buildShareText format records cleanly', () => {
  const saved = createSavedStrip({
    ...DEFAULT_STRIP_CONFIG,
    thought: '  Ship it before midnight.  ',
    signature: '@riya',
  });
  assert.equal(saved.thought, 'Ship it before midnight.');
  assert.ok(saved.id.startsWith('strip-'));
  const share = buildShareText(saved);
  assert.ok(share.includes('Ship it before midnight.'));
  assert.ok(share.includes('@riya'));
});
