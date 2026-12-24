import type { Blind75ProblemDetail } from '../types';
import { defineProblem, tc } from './helper';

export const MATH_BITS_DETAILS: Blind75ProblemDetail[] = [
  defineProblem('rotate-image', {
    starterKind: 'matrix',
    statement: `Rotate an \`n x n\` matrix 90 degrees clockwise in-place and print the rotated matrix.

### Input Format
- Line 1: Integer \`n\`
- Next \`n\` lines: \`n\` space-separated integers

### Output Format
- \`n\` lines of \`n\` space-separated integers`,
    constraints: ['1 <= n <= 20', '-1000 <= matrix[i][j] <= 1000'],
    hints: ['Transpose the matrix, then reverse each row.'],
    testCases: [
      tc(1, '3\n1 2 3\n4 5 6\n7 8 9\n', '7 4 1\n8 5 2\n9 6 3', false, '3x3 clockwise rotation.'),
      tc(2, '2\n1 2\n3 4\n', '3 1\n4 2', false, '2x2 rotation.'),
      tc(3, '1\n42\n', '42', false, '1x1 unchanged.'),
      tc(4, '4\n5 1 9 11\n2 4 8 10\n13 3 6 7\n15 14 12 16\n', '15 13 2 5\n14 3 4 1\n12 6 8 9\n16 7 10 11', true),
      tc(5, '2\n0 0\n0 0\n', '0 0\n0 0', true),
      tc(6, '2\n-1 -2\n-3 -4\n', '-3 -1\n-4 -2', true),
      tc(7, '3\n1 1 1\n2 2 2\n3 3 3\n', '3 2 1\n3 2 1\n3 2 1', true),
    ],
  }),
  defineProblem('spiral-matrix', {
    starterKind: 'matrix',
    statement: `Given an \`m x n\` matrix, print all elements in clockwise spiral order on a single line.

### Input Format
- Line 1: \`m n\`
- Next \`m\` lines: \`n\` space-separated integers

### Output Format
- \`m * n\` space-separated integers`,
    constraints: ['1 <= m, n <= 10'],
    hints: ['Maintain top, bottom, left, right boundaries and shrink after each edge traversal.'],
    testCases: [
      tc(1, '3 3\n1 2 3\n4 5 6\n7 8 9\n', '1 2 3 6 9 8 7 4 5', false, '3x3 spiral.'),
      tc(2, '3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n', '1 2 3 4 8 12 11 10 9 5 6 7', false, 'Rectangular spiral.'),
      tc(3, '1 1\n7\n', '7', false, 'Single cell.'),
      tc(4, '1 3\n1 2 3\n', '1 2 3', true),
      tc(5, '3 1\n1\n2\n3\n', '1 2 3', true),
      tc(6, '2 2\n1 2\n3 4\n', '1 2 4 3', true),
      tc(7, '2 3\n1 2 3\n4 5 6\n', '1 2 3 6 5 4', true),
    ],
  }),
  defineProblem('set-matrix-zeroes', {
    starterKind: 'matrix',
    statement: `Given an \`m x n\` matrix, if an element is \`0\`, set its entire row and column to \`0\` in-place and print the result.

### Input Format
- Line 1: \`m n\`
- Next \`m\` lines: \`n\` space-separated integers

### Output Format
- \`m\` lines of \`n\` space-separated integers`,
    constraints: ['1 <= m, n <= 200'],
    hints: ['Use the first row and first column as markers for O(1) extra space.'],
    testCases: [
      tc(1, '3 3\n1 1 1\n1 0 1\n1 1 1\n', '1 0 1\n0 0 0\n1 0 1', false, 'Center zero clears row & col.'),
      tc(2, '3 4\n0 1 2 0\n3 4 5 2\n1 3 1 5\n', '0 0 0 0\n0 4 5 0\n0 3 1 0', false, 'Two corner zeroes.'),
      tc(3, '1 1\n1\n', '1', false, 'No zeroes.'),
      tc(4, '1 1\n0\n', '0', true),
      tc(5, '2 2\n1 2\n3 4\n', '1 2\n3 4', true),
      tc(6, '1 3\n1 0 1\n', '0 0 0', true),
      tc(7, '3 1\n1\n0\n1\n', '0\n0\n0', true),
    ],
  }),
  defineProblem('number-of-1-bits', {
    starterKind: 'number',
    statement: `Given an unsigned 32-bit integer \`n\`, print the number of set \`1\` bits (Hamming weight).

### Input Format
- Line 1: Non-negative integer \`n\`

### Output Format
- Single integer count`,
    constraints: ['0 <= n <= 2^32 - 1'],
    hints: ["Brian Kernighan's trick: repeat n &= (n - 1) and increment count until n == 0."],
    testCases: [
      tc(1, '11\n', '3', false, '1011 has 3 ones.'),
      tc(2, '128\n', '1', false, 'Power of two.'),
      tc(3, '0\n', '0', false, 'Zero has no set bits.'),
      tc(4, '2147483645\n', '30', true),
      tc(5, '4294967295\n', '32', true),
      tc(6, '1\n', '1', true),
      tc(7, '255\n', '8', true),
    ],
  }),
  defineProblem('counting-bits', {
    starterKind: 'number',
    statement: `Given an integer \`n\`, print an array \`ans\` of length \`n + 1\` where \`ans[i]\` is the number of \`1\` bits in binary representation of \`i\`.

### Input Format
- Line 1: Integer \`n\`

### Output Format
- \`n + 1\` space-separated integers`,
    constraints: ['0 <= n <= 10^5'],
    hints: ['dp[i] = dp[i >> 1] + (i & 1).'],
    testCases: [
      tc(1, '2\n', '0 1 1', false, '0, 1, 10.'),
      tc(2, '5\n', '0 1 1 2 1 2', false, 'Counts for 0..5.'),
      tc(3, '0\n', '0', false, 'Base case.'),
      tc(4, '1\n', '0 1', true),
      tc(5, '4\n', '0 1 1 2 1', true),
      tc(6, '7\n', '0 1 1 2 1 2 2 3', true),
      tc(7, '8\n', '0 1 1 2 1 2 2 3 1', true),
    ],
  }),
  defineProblem('reverse-bits', {
    starterKind: 'number',
    statement: `Reverse the bits of a given 32-bit unsigned integer and print the resulting unsigned 32-bit integer.

### Input Format
- Line 1: Unsigned 32-bit integer \`n\`

### Output Format
- Resulting unsigned 32-bit integer`,
    constraints: ['0 <= n <= 2^32 - 1'],
    hints: ['Loop 32 times: res = (res << 1) | (n & 1); n >>= 1.'],
    testCases: [
      tc(1, '43261596\n', '964176192', false, 'Standard 32-bit reversal.'),
      tc(2, '0\n', '0', false, 'All zeroes.'),
      tc(3, '4294967293\n', '3221225471', false, 'High bits reversed.'),
      tc(4, '1\n', '2147483648', true),
      tc(5, '2147483648\n', '1', true),
      tc(6, '4294967295\n', '4294967295', true),
      tc(7, '2\n', '1073741824', true),
    ],
  }),
  defineProblem('missing-number', {
    starterKind: 'array',
    statement: `Given \`n\` distinct numbers in the range \`[0, n]\`, print the single missing number.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers

### Output Format
- Single missing integer`,
    constraints: ['1 <= n <= 10^4'],
    hints: ['Use Gauss sum n*(n+1)/2 - sum(nums), or XOR all indices and values.'],
    testCases: [
      tc(1, '3\n3 0 1\n', '2', false, '2 is missing.'),
      tc(2, '2\n0 1\n', '2', false, 'n itself is missing.'),
      tc(3, '9\n9 6 4 2 3 5 7 0 1\n', '8', false, '8 is missing.'),
      tc(4, '1\n0\n', '1', true),
      tc(5, '1\n1\n', '0', true),
      tc(6, '4\n1 2 3 4\n', '0', true),
      tc(7, '5\n0 1 2 4 5\n', '3', true),
    ],
  }),
  defineProblem('sum-of-two-integers', {
    starterKind: 'number',
    statement: `Given two integers \`a\` and \`b\`, print their sum without using the \`+\` or \`-\` operators.

### Input Format
- Line 1: Two integers \`a b\`

### Output Format
- Single integer sum`,
    constraints: ['-1000 <= a, b <= 1000'],
    hints: ['XOR gives sum without carry; (a & b) << 1 gives the carry. Repeat until carry is 0.'],
    testCases: [
      tc(1, '1 2\n', '3', false, 'Positive sum.'),
      tc(2, '2 3\n', '5', false, 'With carry bit.'),
      tc(3, '-1 1\n', '0', false, 'Cancels to zero.'),
      tc(4, '-5 -7\n', '-12', true),
      tc(5, '0 0\n', '0', true),
      tc(6, '-10 4\n', '-6', true),
      tc(7, '1000 -1000\n', '0', true),
    ],
  }),
];
