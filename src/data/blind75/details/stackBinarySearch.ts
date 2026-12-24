import type { Blind75ProblemDetail } from '../types';
import { defineProblem, tc } from './helper';

export const STACK_BINARY_SEARCH_DETAILS: Blind75ProblemDetail[] = [
  defineProblem('valid-parentheses', {
    starterKind: 'string',
    statement: `Given a string \`s\` containing only \`(\`, \`)\`, \`{\`, \`}\`, \`[\`, and \`]\`, print \`true\` if brackets are closed properly and in the correct order, else \`false\`.

### Input Format
- Line 1: Bracket string \`s\`

### Output Format
- \`true\` or \`false\``,
    constraints: ['1 <= |s| <= 10^4'],
    hints: ['Push opening brackets onto a stack.', 'On a closing bracket, check the stack top matches and pop.'],
    testCases: [
      tc(1, '()\n', 'true', false, 'Simple matched pair.'),
      tc(2, '()[]{}\n', 'true', false, 'Sequential matched pairs.'),
      tc(3, '(]\n', 'false', false, 'Mismatched types.'),
      tc(4, '([{}])\n', 'true', true),
      tc(5, '([)]\n', 'false', true),
      tc(6, '(((\n', 'false', true),
      tc(7, ']\n', 'false', true),
    ],
  }),
  defineProblem('find-minimum-in-rotated-sorted-array', {
    starterKind: 'array',
    statement: `Given a sorted array of unique integers rotated between 1 and \`n\` times, print its minimum element in O(log n) time.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers

### Output Format
- Single integer minimum`,
    constraints: ['1 <= n <= 5000', '-5000 <= nums[i] <= 5000', 'All elements are unique'],
    hints: ['Compare nums[mid] with nums[right].', 'If nums[mid] > nums[right], the minimum lies to the right of mid.'],
    testCases: [
      tc(1, '5\n3 4 5 1 2\n', '1', false, 'Rotated at index 3.'),
      tc(2, '7\n4 5 6 7 0 1 2\n', '0', false, 'Pivot is 0.'),
      tc(3, '4\n11 13 15 17\n', '11', false, 'Not rotated.'),
      tc(4, '1\n42\n', '42', true),
      tc(5, '2\n2 1\n', '1', true),
      tc(6, '3\n3 1 2\n', '1', true),
      tc(7, '5\n-1 0 1 2 -2\n', '-2', true),
    ],
  }),
  defineProblem('search-in-rotated-sorted-array', {
    starterKind: 'array',
    statement: `Given a rotated sorted array of unique integers and a \`target\`, print the index of \`target\` in O(log n) time, or \`-1\` if not found.

### Input Format
- Line 1: Two integers \`n\` and \`target\`
- Line 2: \`n\` space-separated integers

### Output Format
- Single integer index or \`-1\``,
    constraints: ['1 <= n <= 5000', '-10^4 <= nums[i], target <= 10^4'],
    hints: ['At every mid, at least one half [left..mid] or [mid..right] is sorted.', 'Check if target lies within the sorted half to decide which side to discard.'],
    testCases: [
      tc(1, '7 0\n4 5 6 7 0 1 2\n', '4', false, '0 is at index 4.'),
      tc(2, '7 3\n4 5 6 7 0 1 2\n', '-1', false, '3 is not in the array.'),
      tc(3, '1 0\n1\n', '-1', false, 'Single non-matching element.'),
      tc(4, '1 1\n1\n', '0', true),
      tc(5, '2 1\n3 1\n', '1', true),
      tc(6, '5 5\n5 1 2 3 4\n', '0', true),
      tc(7, '6 2\n4 5 6 1 2 3\n', '4', true),
    ],
  }),
];
