import type { Blind75ProblemDetail } from '../types';
import { defineProblem, tc } from './helper';

export const SLIDING_WINDOW_DETAILS: Blind75ProblemDetail[] = [
  defineProblem('best-time-to-buy-and-sell-stock', {
    starterKind: 'array',
    statement: `Given an array \`prices\` where \`prices[i]\` is the stock price on day \`i\`, print the maximum profit from one buy and one later sell (or \`0\` if no profit is possible).

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers

### Output Format
- Single integer max profit`,
    constraints: ['1 <= n <= 10^5', '0 <= prices[i] <= 10^4'],
    hints: ['Track the minimum price seen so far.', 'Update maxProfit = max(maxProfit, price - minPrice).'],
    testCases: [
      tc(1, '6\n7 1 5 3 6 4\n', '5', false, 'Buy at 1, sell at 6.'),
      tc(2, '5\n7 6 4 3 1\n', '0', false, 'Strictly decreasing prices.'),
      tc(3, '1\n5\n', '0', false, 'Single day.'),
      tc(4, '2\n1 2\n', '1', true),
      tc(5, '2\n2 1\n', '0', true),
      tc(6, '5\n2 4 1 7 3\n', '6', true),
      tc(7, '4\n5 5 5 5\n', '0', true),
    ],
  }),
  defineProblem('longest-substring-without-repeating-characters', {
    starterKind: 'string',
    statement: `Given a string \`s\`, print the length of the longest substring without repeating characters.

### Input Format
- Line 1: String \`s\`

### Output Format
- Single integer length`,
    constraints: ['0 <= |s| <= 5 * 10^4', 's consists of ASCII characters'],
    hints: ['Maintain a sliding window with a map of each character to its latest index.', 'Advance left pointer past any repeated character inside the current window.'],
    testCases: [
      tc(1, 'abcabcbb\n', '3', false, 'Longest is "abc".'),
      tc(2, 'bbbbb\n', '1', false, 'Longest is "b".'),
      tc(3, 'pwwkew\n', '3', false, 'Longest is "wke".'),
      tc(4, '\n', '0', true),
      tc(5, 'a\n', '1', true),
      tc(6, 'dvdf\n', '3', true),
      tc(7, 'abba\n', '2', true),
    ],
  }),
  defineProblem('longest-repeating-character-replacement', {
    starterKind: 'string',
    statement: `Given an uppercase string \`s\` and integer \`k\`, you may replace at most \`k\` characters with any uppercase letter. Print the length of the longest substring containing the same letter.

### Input Format
- Line 1: String \`s\`
- Line 2: Integer \`k\`

### Output Format
- Single integer max length`,
    constraints: ['1 <= |s| <= 10^5', '0 <= k <= |s|'],
    hints: ['A window is valid when (windowLen - maxFreq) <= k.', 'Shrink the left edge whenever more than k replacements are required.'],
    testCases: [
      tc(1, 'ABAB\n2\n', '4', false, 'Replace 2 As or 2 Bs.'),
      tc(2, 'AABABBA\n1\n', '4', false, 'Replace middle A -> BBBB.'),
      tc(3, 'AAAA\n0\n', '4', false, 'Already uniform.'),
      tc(4, 'A\n0\n', '1', true),
      tc(5, 'ABCDE\n2\n', '3', true),
      tc(6, 'ABCDE\n4\n', '5', true),
      tc(7, 'BAAAB\n2\n', '5', true),
    ],
  }),
  defineProblem('minimum-window-substring', {
    starterKind: 'string',
    statement: `Given strings \`s\` and \`t\`, print the minimum substring of \`s\` that contains every character of \`t\` (including duplicates). Print empty line if none exists.

### Input Format
- Line 1: String \`s\`
- Line 2: String \`t\`

### Output Format
- Minimum window substring (or empty line)`,
    constraints: ['1 <= |s|, |t| <= 10^5', 'English letters'],
    hints: ['Expand the right pointer until all required counts are satisfied.', 'Shrink from the left while keeping the window valid to minimize length.'],
    testCases: [
      tc(1, 'ADOBECODEBANC\nABC\n', 'BANC', false, 'Shortest substring containing A, B, and C.'),
      tc(2, 'a\na\n', 'a', false, 'Exact single character match.'),
      tc(3, 'a\naa\n', '', false, 'Not enough As in s.'),
      tc(4, 'ab\nb\n', 'b', true),
      tc(5, 'aaflslflsldkalskaaa\naaa\n', 'aaa', true),
      tc(6, 'abc\nd\n', '', true),
      tc(7, 'bba\nab\n', 'ba', true),
    ],
  }),
];
