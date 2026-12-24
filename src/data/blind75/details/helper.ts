import { BLIND75_CATALOG } from '../catalog';
import { buildStarterTemplates } from '../starterTemplates';
import type { Blind75ProblemDetail, CompareMode, SupportedLanguage, TestCase } from '../types';

type StarterKind = 'array' | 'string' | 'tree' | 'graph' | 'matrix' | 'design' | 'number' | 'intervals';

export function defineProblem(
  slug: string,
  spec: {
    statement: string;
    constraints: string[];
    hints: string[];
    compareMode?: CompareMode;
    timeLimitMs?: number;
    starterKind?: StarterKind;
    starterCode?: Record<SupportedLanguage, string>;
    testCases: TestCase[];
  }
): Blind75ProblemDetail {
  const meta = BLIND75_CATALOG.find((p) => p.slug === slug);
  if (!meta) {
    throw new Error(`Unknown Blind 75 slug: ${slug}`);
  }
  return {
    ...meta,
    statement: spec.statement,
    constraints: spec.constraints,
    hints: spec.hints,
    compareMode: spec.compareMode ?? 'exact',
    timeLimitMs: spec.timeLimitMs ?? 2000,
    starterCode: spec.starterCode ?? buildStarterTemplates(meta.title, spec.starterKind ?? 'array'),
    testCases: spec.testCases,
  };
}

export function tc(
  n: number,
  input: string,
  expectedOutput: string,
  isHidden = false,
  explanation?: string
): TestCase {
  return explanation
    ? { id: `tc-${n}`, input, expectedOutput, isHidden, explanation }
    : { id: `tc-${n}`, input, expectedOutput, isHidden };
}
