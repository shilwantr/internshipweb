import { BLIND75_CATALOG, BLIND75_CATEGORIES } from './catalog';
import type { Blind75ProblemDetail } from './types';
import { ARRAYS_HASHING_DETAILS } from './details/arraysHashing';
import { TWO_POINTERS_DETAILS } from './details/twoPointers';
import { SLIDING_WINDOW_DETAILS } from './details/slidingWindow';
import { STACK_BINARY_SEARCH_DETAILS } from './details/stackBinarySearch';
import { LINKED_LIST_DETAILS } from './details/linkedList';
import { TREES_DETAILS } from './details/trees';
import { TRIES_HEAP_BACKTRACKING_DETAILS } from './details/triesHeapBacktracking';
import { GRAPHS_DETAILS } from './details/graphs';
import { DYNAMIC_PROGRAMMING_DETAILS } from './details/dynamicProgramming';
import { GREEDY_INTERVALS_DETAILS } from './details/greedyIntervals';
import { MATH_BITS_DETAILS } from './details/mathBits';

export * from './types';
export { BLIND75_CATALOG, BLIND75_CATEGORIES };

export const BLIND75_DETAILS: Blind75ProblemDetail[] = [
  ...ARRAYS_HASHING_DETAILS,
  ...TWO_POINTERS_DETAILS,
  ...SLIDING_WINDOW_DETAILS,
  ...STACK_BINARY_SEARCH_DETAILS,
  ...LINKED_LIST_DETAILS,
  ...TREES_DETAILS,
  ...TRIES_HEAP_BACKTRACKING_DETAILS,
  ...GRAPHS_DETAILS,
  ...DYNAMIC_PROGRAMMING_DETAILS,
  ...GREEDY_INTERVALS_DETAILS,
  ...MATH_BITS_DETAILS,
];

const BY_SLUG = new Map<string, Blind75ProblemDetail>(
  BLIND75_DETAILS.map((problem) => [problem.slug, problem])
);

export function getProblemBySlug(slug: string): Blind75ProblemDetail | undefined {
  return BY_SLUG.get(slug);
}
