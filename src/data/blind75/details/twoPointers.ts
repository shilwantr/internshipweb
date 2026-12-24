import type { Blind75ProblemDetail } from '../types';
import { defineProblem, tc } from './helper';

export const TWO_POINTERS_DETAILS: Blind75ProblemDetail[] = [
  defineProblem('valid-palindrome', {
    starterKind: 'string',
    statement: `Given a string \`s\`, print \`true\` if it is a palindrome after converting uppercase letters to lowercase and removing all non-alphanumeric characters, otherwise \`false\`.

### Input Format
- Line 1: String \`s\`

### Output Format
- \`true\` or \`false\``,
    constraints: ['1 <= |s| <= 2 * 10^5', 'Printable ASCII characters'],
    hints: ['Use left and right pointers moving inward.', 'Skip non-alphanumeric characters and compare lowercase values.'],
    testCases: [
      tc(1, 'A man, a plan, a canal: Panama\n', 'true', false, 'amanaplanacanalpanama is a palindrome.'),
      tc(2, 'race a car\n', 'false', false, 'raceacar is not a palindrome.'),
      tc(3, ' \n', 'true', false, 'Empty after filtering is a palindrome.'),
      tc(4, '0P\n', 'false', true),
      tc(5, 'a.\n', 'true', true),
      tc(6, '12321\n', 'true', true),
      tc(7, 'No lemon, no melon!\n', 'true', true),
    ],
  }),
  defineProblem('3sum', {
    starterKind: 'array',
    compareMode: 'unordered_lines',
    statement: `Given an integer array \`nums\`, find all unique triplets \`[a, b, c]\` such that \`a + b + c == 0\`. Print each sorted triplet on its own line (or empty output if none).

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers

### Output Format
- One sorted triplet \`a b c\` per line`,
    constraints: ['3 <= n <= 3000', '-10^5 <= nums[i] <= 10^5'],
    hints: ['Sort the array first, then fix nums[i] and run two pointers on (i+1..n-1).', 'Skip duplicate values for i, left, and right pointers.'],
    testCases: [
      tc(1, '6\n-1 0 1 2 -1 -4\n', '-1 -1 2\n-1 0 1', false, 'Two unique triplets sum to 0.'),
      tc(2, '3\n0 1 1\n', '', false, 'No triplet sums to 0.'),
      tc(3, '3\n0 0 0\n', '0 0 0', false, 'Single all-zero triplet.'),
      tc(4, '4\n0 0 0 0\n', '0 0 0', true),
      tc(5, '5\n-2 0 1 1 2\n', '-2 0 2\n-2 1 1', true),
      tc(6, '4\n1 2 -2 -1\n', '', true),
      tc(7, '6\n-4 -2 -2 -2 0 1 2 2 2 3 3 4 4 6 6\n', '-4 -2 6\n-4 0 4\n-4 1 3\n-4 2 2\n-2 -2 4\n-2 0 2', true),
    ],
  }),
  defineProblem('container-with-most-water', {
    starterKind: 'array',
    statement: `Given \`n\` non-negative integers representing vertical line heights, find two lines that together with the x-axis form a container holding the most water.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated heights

### Output Format
- Single integer maximum area`,
    constraints: ['2 <= n <= 10^5', '0 <= height[i] <= 10^4'],
    hints: ['Start pointers at both ends to maximize width.', 'Always move the shorter wall inward.'],
    testCases: [
      tc(1, '9\n1 8 6 2 5 4 8 3 7\n', '49', false, 'Between indices 1 and 8: min(8,7)*(8-1) = 49.'),
      tc(2, '2\n1 1\n', '1', false, 'Minimum array.'),
      tc(3, '5\n4 3 2 1 4\n', '16', false, 'Outer walls give 4 * 4 = 16.'),
      tc(4, '2\n0 100\n', '0', true),
      tc(5, '6\n1 2 4 3 2 1\n', '6', true),
      tc(6, '4\n1 2 1 2\n', '4', true),
      tc(7, '5\n10000 10000 10000 10000 10000\n', '40000', true),
    ],
  }),
];
