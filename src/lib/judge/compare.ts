import type { CompareMode } from '../../data/blind75/types';

export function normalizeOutput(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

export function outputsMatch(
  actualRaw: string,
  expectedRaw: string,
  mode: CompareMode = 'exact'
): boolean {
  const actual = normalizeOutput(actualRaw);
  const expected = normalizeOutput(expectedRaw);

  if (mode === 'exact') return actual === expected;

  if (mode === 'unordered_lines') {
    const a = actual ? actual.split('\n').sort() : [];
    const b = expected ? expected.split('\n').sort() : [];
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }

  if (mode === 'unordered_tokens') {
    const a = actual.split(/\s+/).filter(Boolean).sort();
    const b = expected.split(/\s+/).filter(Boolean).sort();
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }

  if (mode === 'float_1e5') {
    const a = actual.split(/\s+/).filter(Boolean).map(Number);
    const b = expected.split(/\s+/).filter(Boolean).map(Number);
    return (
      a.length === b.length &&
      a.every((v, i) => !Number.isNaN(v) && Math.abs(v - b[i]) <= 1e-5)
    );
  }

  return actual === expected;
}
