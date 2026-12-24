export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type SupportedLanguage = 'cpp' | 'c' | 'java' | 'python';
export type CompareMode = 'exact' | 'unordered_lines' | 'unordered_tokens' | 'float_1e5';

export interface TestCase {
  id: string;
  input: string; // Exact stdin fed to the program
  expectedOutput: string; // Expected stdout
  isHidden?: boolean; // False = shown in UI; True = hidden validation case
  explanation?: string;
}

export interface Blind75ProblemMeta {
  id: number; // 1..75
  lcNumber: number; // Canonical reference number
  slug: string; // e.g. "two-sum"
  title: string;
  category: string; // One of the 18 NeetCode Blind 75 categories
  patternTag: string; // Primary algorithmic pattern
  difficulty: Difficulty;
}

export interface Blind75ProblemDetail extends Blind75ProblemMeta {
  statement: string; // Markdown problem statement + I/O format specification
  constraints: string[];
  hints: string[];
  compareMode: CompareMode;
  timeLimitMs: number; // Default 2000
  starterCode: Record<SupportedLanguage, string>;
  testCases: TestCase[]; // Minimum 3 visible + 4 hidden edge cases per problem
}
