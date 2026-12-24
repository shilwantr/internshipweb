import type { Blind75ProblemDetail } from '../types';
import { defineProblem, tc } from './helper';

export const DYNAMIC_PROGRAMMING_DETAILS: Blind75ProblemDetail[] = [
  defineProblem('climbing-stairs', {
    starterKind: 'number',
    statement: `You are climbing a staircase of \`n\` steps. Each time you can climb 1 or 2 steps. Print the number of distinct ways to reach the top.

### Input Format
- Line 1: Integer \`n\`

### Output Format
- Single integer ways`,
    constraints: ['1 <= n <= 45'],
    hints: ['ways(n) = ways(n-1) + ways(n-2) with ways(1)=1, ways(2)=2.', 'Track only the last two variables for O(1) space.'],
    testCases: [
      tc(1, '2\n', '2', false, '1+1 or 2.'),
      tc(2, '3\n', '3', false, '1+1+1, 1+2, 2+1.'),
      tc(3, '1\n', '1', false, 'Base case.'),
      tc(4, '4\n', '5', true),
      tc(5, '5\n', '8', true),
      tc(6, '10\n', '89', true),
      tc(7, '20\n', '10946', true),
    ],
  }),
  defineProblem('house-robber', {
    starterKind: 'array',
    statement: `Given non-negative integers representing money in each house along a street, print the maximum amount you can rob without robbing two adjacent houses.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated non-negative integers

### Output Format
- Single integer max loot`,
    constraints: ['1 <= n <= 100', '0 <= nums[i] <= 400'],
    hints: ['dp[i] = max(dp[i-1], dp[i-2] + nums[i]).'],
    testCases: [
      tc(1, '4\n1 2 3 1\n', '4', false, 'Rob houses 0 and 2.'),
      tc(2, '5\n2 7 9 3 1\n', '12', false, 'Rob houses 0, 2, 4.'),
      tc(3, '1\n5\n', '5', false, 'Single house.'),
      tc(4, '2\n1 9\n', '9', true),
      tc(5, '4\n2 1 1 2\n', '4', true),
      tc(6, '3\n0 0 0\n', '0', true),
      tc(7, '6\n6 7 1 30 8 2\n', '39', true),
    ],
  }),
  defineProblem('house-robber-ii', {
    starterKind: 'array',
    statement: `Same as House Robber, except houses are arranged in a circle (first and last are adjacent). Print the maximum amount you can rob.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers

### Output Format
- Single integer max loot`,
    constraints: ['1 <= n <= 100', '0 <= nums[i] <= 1000'],
    hints: ['Take the max of robbing houses [0..n-2] and robbing houses [1..n-1].'],
    testCases: [
      tc(1, '3\n2 3 2\n', '3', false, 'Cannot rob both index 0 and 2.'),
      tc(2, '4\n1 2 3 1\n', '4', false, 'Rob index 1 and 3 (or 0 and 2).'),
      tc(3, '3\n1 2 3\n', '3', false, 'Rob house 2.'),
      tc(4, '1\n7\n', '7', true),
      tc(5, '2\n4 9\n', '9', true),
      tc(6, '5\n1 3 1 3 100\n', '103', true),
      tc(7, '4\n0 0 0 0\n', '0', true),
    ],
  }),
  defineProblem('longest-palindromic-substring', {
    starterKind: 'string',
    statement: `Given a string \`s\`, print the longest palindromic substring in \`s\`.

### Input Format
- Line 1: String \`s\`

### Output Format
- Longest palindromic substring`,
    constraints: ['1 <= |s| <= 1000'],
    hints: ['Expand around every odd center (i, i) and even center (i, i+1).'],
    testCases: [
      tc(1, 'babad\n', 'bab', false, '"bab" or "aba" (length 3).'),
      tc(2, 'cbbd\n', 'bb', false, 'Even palindrome.'),
      tc(3, 'a\n', 'a', false, 'Single character.'),
      tc(4, 'racecar\n', 'racecar', true),
      tc(5, 'ac\n', 'a', true),
      tc(6, 'abacdfgdcaba\n', 'aba', true),
      tc(7, 'aaaa\n', 'aaaa', true),
    ],
  }),
  defineProblem('palindromic-substrings', {
    starterKind: 'string',
    statement: `Given a string \`s\`, print the total number of palindromic substrings in it.

### Input Format
- Line 1: String \`s\`

### Output Format
- Single integer count`,
    constraints: ['1 <= |s| <= 1000'],
    hints: ['Expand around every odd and even center and count each valid match.'],
    testCases: [
      tc(1, 'abc\n', '3', false, '"a", "b", "c".'),
      tc(2, 'aaa\n', '6', false, '"a"x3, "aa"x2, "aaa"x1.'),
      tc(3, 'a\n', '1', false, 'Single character.'),
      tc(4, 'abba\n', '6', true),
      tc(5, 'racecar\n', '10', true),
      tc(6, 'ab\n', '2', true),
      tc(7, 'aaaa\n', '10', true),
    ],
  }),
  defineProblem('decode-ways', {
    starterKind: 'string',
    statement: `A message containing letters \`A-Z\` is encoded as \`1-26\`. Given a digit string \`s\`, print the number of ways to decode it.

### Input Format
- Line 1: Digit string \`s\`

### Output Format
- Single integer ways`,
    constraints: ['1 <= |s| <= 100'],
    hints: ['dp[i] adds dp[i-1] if s[i-1] != "0", and dp[i-2] if 10 <= s[i-2..i-1] <= 26.'],
    testCases: [
      tc(1, '12\n', '2', false, '"AB" or "L".'),
      tc(2, '226\n', '3', false, '"BZ", "VF", or "BBF".'),
      tc(3, '06\n', '0', false, 'Leading zero is invalid.'),
      tc(4, '10\n', '1', true),
      tc(5, '27\n', '1', true),
      tc(6, '0\n', '0', true),
      tc(7, '11106\n', '2', true),
    ],
  }),
  defineProblem('coin-change', {
    starterKind: 'array',
    statement: `Given coin denominations and a target \`amount\`, print the fewest number of coins needed to make \`amount\`, or \`-1\` if impossible.

### Input Format
- Line 1: \`n amount\`
- Line 2: \`n\` coin values

### Output Format
- Minimum coin count or \`-1\``,
    constraints: ['1 <= n <= 12', '0 <= amount <= 10^4'],
    hints: ['Bottom-up unbounded knapsack DP: dp[a] = min(dp[a], 1 + dp[a - coin]).'],
    testCases: [
      tc(1, '3 11\n1 2 5\n', '3', false, '5 + 5 + 1.'),
      tc(2, '1 3\n2\n', '-1', false, 'Impossible to form 3 with 2s.'),
      tc(3, '1 0\n1\n', '0', false, '0 coins for amount 0.'),
      tc(4, '3 6\n1 3 4\n', '2', true),
      tc(5, '2 7\n2 4\n', '-1', true),
      tc(6, '4 15\n1 5 10 25\n', '2', true),
      tc(7, '1 5\n5\n', '1', true),
    ],
  }),
  defineProblem('maximum-product-subarray', {
    starterKind: 'array',
    statement: `Given an integer array \`nums\`, find a contiguous subarray that has the largest product and print that product.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers

### Output Format
- Single integer max product`,
    constraints: ['1 <= n <= 2 * 10^4', '-10 <= nums[i] <= 10'],
    hints: ['Track both current max and current min product because multiplying by a negative swaps them.'],
    testCases: [
      tc(1, '4\n2 3 -2 4\n', '6', false, '[2, 3] gives 6.'),
      tc(2, '3\n-2 0 -1\n', '0', false, 'Single zero beats negative products.'),
      tc(3, '1\n-5\n', '-5', false, 'Single element.'),
      tc(4, '3\n-2 3 -4\n', '24', true),
      tc(5, '2\n-2 -3\n', '6', true),
      tc(6, '4\n0 2 0 3\n', '3', true),
      tc(7, '5\n1 2 3 4 5\n', '120', true),
    ],
  }),
  defineProblem('word-break', {
    starterKind: 'string',
    statement: `Given a string \`s\` and a dictionary of \`n\` words, print \`true\` if \`s\` can be segmented into a space-separated sequence of dictionary words.

### Input Format
- Line 1: String \`s\`
- Line 2: Integer \`n\`
- Next \`n\` lines: Dictionary words

### Output Format
- \`true\` or \`false\``,
    constraints: ['1 <= |s| <= 300', '1 <= n <= 1000'],
    hints: ['dp[i] is true if s[0..i) can be formed from dictionary words.'],
    testCases: [
      tc(1, 'leetcode\n2\nleet\ncode\n', 'true', false, 'leet + code.'),
      tc(2, 'applepenapple\n2\napple\npen\n', 'true', false, 'apple + pen + apple.'),
      tc(3, 'catsandog\n5\ncats\ndog\nsand\nand\ncat\n', 'false', false, 'No valid segmentation.'),
      tc(4, 'a\n1\na\n', 'true', true),
      tc(5, 'ab\n2\na\nb\n', 'true', true),
      tc(6, 'abcd\n3\na\nabc\ncd\n', 'false', true),
      tc(7, 'cars\n3\ncar\nca\nrs\n', 'true', true),
    ],
  }),
  defineProblem('longest-increasing-subsequence', {
    starterKind: 'array',
    statement: `Given an integer array \`nums\`, print the length of the longest strictly increasing subsequence.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers

### Output Format
- Single integer length`,
    constraints: ['1 <= n <= 2500', '-10^4 <= nums[i] <= 10^4'],
    hints: ['Maintain a tails array and binary search with lower_bound for O(n log n).'],
    testCases: [
      tc(1, '8\n10 9 2 5 3 7 101 18\n', '4', false, '[2, 3, 7, 101].'),
      tc(2, '6\n0 1 0 3 2 3\n', '4', false, '[0, 1, 2, 3].'),
      tc(3, '7\n7 7 7 7 7 7 7\n', '1', false, 'Strictly increasing.'),
      tc(4, '1\n5\n', '1', true),
      tc(5, '5\n5 4 3 2 1\n', '1', true),
      tc(6, '5\n1 2 3 4 5\n', '5', true),
      tc(7, '6\n3 10 2 1 20 30\n', '4', true),
    ],
  }),
  defineProblem('unique-paths', {
    starterKind: 'number',
    statement: `A robot starts at the top-left corner of an \`m x n\` grid and can only move right or down. Print the number of unique paths to the bottom-right corner.

### Input Format
- Line 1: Two integers \`m n\`

### Output Format
- Single integer number of paths`,
    constraints: ['1 <= m, n <= 100', 'Answer fits in 32-bit int'],
    hints: ['dp[r][c] = dp[r-1][c] + dp[r][c-1], or compute C(m+n-2, m-1).'],
    testCases: [
      tc(1, '3 7\n', '28', false, '3x7 grid.'),
      tc(2, '3 2\n', '3', false, '3x2 grid.'),
      tc(3, '1 1\n', '1', false, 'Already at destination.'),
      tc(4, '1 10\n', '1', true),
      tc(5, '2 2\n', '2', true),
      tc(6, '3 3\n', '6', true),
      tc(7, '4 4\n', '20', true),
    ],
  }),
  defineProblem('longest-common-subsequence', {
    starterKind: 'string',
    statement: `Given two strings \`text1\` and \`text2\`, print the length of their longest common subsequence.

### Input Format
- Line 1: String \`text1\`
- Line 2: String \`text2\`

### Output Format
- Single integer LCS length`,
    constraints: ['1 <= |text1|, |text2| <= 1000'],
    hints: ['If chars match: 1 + dp[i-1][j-1], else max(dp[i-1][j], dp[i][j-1]).'],
    testCases: [
      tc(1, 'abcde\nace\n', '3', false, 'LCS is "ace".'),
      tc(2, 'abc\nabc\n', '3', false, 'Identical strings.'),
      tc(3, 'abc\ndef\n', '0', false, 'No common chars.'),
      tc(4, 'a\na\n', '1', true),
      tc(5, 'a\nb\n', '0', true),
      tc(6, 'bl\nyby\n', '1', true),
      tc(7, 'oxcpqrsvwf\nshmtulqrypy\n', '2', true),
    ],
  }),
];
