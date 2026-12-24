import type { Blind75ProblemDetail } from '../types';
import { defineProblem, tc } from './helper';

export const TRIES_HEAP_BACKTRACKING_DETAILS: Blind75ProblemDetail[] = [
  defineProblem('implement-trie-prefix-tree', {
    starterKind: 'design',
    statement: `Implement a Trie supporting \`insert word\`, \`search word\`, and \`startsWith prefix\`. Print \`true\` or \`false\` for each \`search\` and \`startsWith\` query.

### Input Format
- Line 1: Integer \`Q\`
- Next \`Q\` lines: Command and lowercase word

### Output Format
- One line (\`true\`/\`false\`) per \`search\` or \`startsWith\` command`,
    constraints: ['1 <= Q <= 3 * 10^4', 'Words contain lowercase English letters'],
    hints: ['Each Trie node holds 26 child pointers and an isEnd boolean.'],
    testCases: [
      tc(1, '6\ninsert apple\nsearch apple\nsearch app\nstartsWith app\ninsert app\nsearch app\n', 'true\nfalse\ntrue\ntrue', false, 'Standard Trie operations.'),
      tc(2, '2\nsearch a\nstartsWith a\n', 'false\nfalse', false, 'Empty Trie.'),
      tc(3, '3\ninsert hello\nstartsWith hell\nsearch hell\n', 'true\nfalse', false, 'Prefix vs full word.'),
      tc(4, '4\ninsert a\nsearch a\nsearch b\nstartsWith a\n', 'true\nfalse\ntrue', true),
      tc(5, '3\ninsert code\ninsert coding\nstartsWith cod\n', 'true', true),
      tc(6, '3\ninsert cat\ninsert cat\nsearch cat\n', 'true', true),
      tc(7, '4\ninsert xyz\nstartsWith xy\nstartsWith yz\nsearch xyz\n', 'true\nfalse\ntrue', true),
    ],
  }),
  defineProblem('design-add-and-search-words-data-structure', {
    starterKind: 'design',
    statement: `Implement a WordDictionary supporting \`addWord word\` and \`search word\` (where \`.\` matches any single lowercase letter). Print \`true\` or \`false\` for each \`search\`.

### Input Format
- Line 1: Integer \`Q\`
- Next \`Q\` lines: \`addWord w\` or \`search w\`

### Output Format
- One line (\`true\`/\`false\`) per \`search\` command`,
    constraints: ['1 <= Q <= 10^4', '1 <= |w| <= 25'],
    hints: ['Store words in a Trie.', 'On `.`, recursively try all non-null children.'],
    testCases: [
      tc(1, '7\naddWord bad\naddWord dad\naddWord mad\nsearch pad\nsearch bad\nsearch .ad\nsearch b..\n', 'false\ntrue\ntrue\ntrue', false, 'Wildcard matching.'),
      tc(2, '2\naddWord a\nsearch .\n', 'true', false, 'Single dot matches any char.'),
      tc(3, '2\naddWord a\nsearch ..\n', 'false', false, 'Length mismatch.'),
      tc(4, '4\naddWord dog\nsearch d.g\nsearch ...\nsearch ....\n', 'true\ntrue\nfalse', true),
      tc(5, '3\naddWord test\nsearch t..t\nsearch t..s\n', 'true\nfalse', true),
      tc(6, '1\nsearch .\n', 'false', true),
      tc(7, '4\naddWord ab\naddWord ba\nsearch .b\nsearch b.\n', 'true\ntrue', true),
    ],
  }),
  defineProblem('word-search-ii', {
    starterKind: 'matrix',
    compareMode: 'unordered_lines',
    statement: `Given an \`m x n\` character board and a list of words, print all words from the list that can be formed by sequentially adjacent (up/down/left/right) cells without reusing a cell.

### Input Format
- Line 1: \`m n\`
- Next \`m\` lines: \`n\` space-separated characters
- Next line: Integer \`k\`
- Next \`k\` lines: One word per line

### Output Format
- One found word per line`,
    constraints: ['1 <= m, n <= 12', '1 <= k <= 3 * 10^4'],
    hints: ['Insert all dictionary words into a Trie to prune dead branches immediately.', 'Mark visited cells in-place and deduplicate found words.'],
    testCases: [
      tc(1, '4 4\no a a n\ne t a e\ni h k r\ni f l v\n4\noath\npea\neat\nrain\n', 'oath\neat', false, 'Two words found.'),
      tc(2, '2 2\na b\nc d\n1\nabcb\n', '', false, 'Cannot reuse cell b.'),
      tc(3, '1 1\na\n1\na\n', 'a', false, 'Single cell match.'),
      tc(4, '1 1\na\n1\nb\n', '', true),
      tc(5, '2 2\na a\na a\n2\naa\naaaa\n', 'aa\naaaa', true),
      tc(6, '2 3\na b c\nd e f\n2\nabcfed\nxyz\n', 'abcfed', true),
      tc(7, '2 2\nc a\nt s\n2\ncat\nsat\n', 'cat', true),
    ],
  }),
  defineProblem('find-median-from-data-stream', {
    starterKind: 'design',
    compareMode: 'float_1e5',
    statement: `Design a MedianFinder supporting \`addNum x\` and \`findMedian\`. Print the median (to at least 5 decimal places if fractional) for each \`findMedian\` command.

### Input Format
- Line 1: Integer \`Q\`
- Next \`Q\` lines: \`addNum x\` or \`findMedian\`

### Output Format
- One numeric line per \`findMedian\``,
    constraints: ['1 <= Q <= 5 * 10^4', '-10^5 <= x <= 10^5'],
    hints: ['Maintain a max-heap for the lower half and a min-heap for the upper half.', 'Keep heap sizes balanced within 1.'],
    testCases: [
      tc(1, '5\naddNum 1\naddNum 2\nfindMedian\naddNum 3\nfindMedian\n', '1.5\n2', false, '1.5 then 2.'),
      tc(2, '2\naddNum -1\nfindMedian\n', '-1', false, 'Single negative value.'),
      tc(3, '4\naddNum 6\naddNum 10\naddNum 2\nfindMedian\n', '6', false, 'Median of {2, 6, 10}.'),
      tc(4, '4\naddNum 1\naddNum 1\naddNum 1\nfindMedian\n', '1', true),
      tc(5, '5\naddNum 10\naddNum 20\nfindMedian\naddNum 30\naddNum 40\nfindMedian\n', '15\n25', true),
      tc(6, '3\naddNum -5\naddNum 5\nfindMedian\n', '0', true),
      tc(7, '5\naddNum 0\naddNum 0\naddNum 1\naddNum 2\nfindMedian\n', '0.5', true),
    ],
  }),
  defineProblem('combination-sum', {
    starterKind: 'array',
    compareMode: 'unordered_lines',
    statement: `Given distinct positive integers \`candidates\` and a \`target\`, print all unique combinations where numbers sum to \`target\`. Each candidate may be used unlimited times.

### Input Format
- Line 1: \`n target\`
- Line 2: \`n\` distinct positive integers

### Output Format
- One sorted combination per line (space-separated)`,
    constraints: ['1 <= n <= 30', '1 <= target <= 40'],
    hints: ['Backtrack with index i: either pick candidates[i] (stay at i) or skip (move to i+1).'],
    testCases: [
      tc(1, '4 7\n2 3 6 7\n', '2 2 3\n7', false, 'Two unique combinations.'),
      tc(2, '3 8\n2 3 5\n', '2 2 2 2\n2 3 3\n3 5', false, 'Three combinations.'),
      tc(3, '1 1\n2\n', '', false, 'No valid combination.'),
      tc(4, '1 4\n2\n', '2 2', true),
      tc(5, '2 5\n1 5\n', '1 1 1 1 1\n5', true),
      tc(6, '2 3\n3 4\n', '3', true),
      tc(7, '3 6\n2 3 6\n', '2 2 2\n3 3\n6', true),
    ],
  }),
  defineProblem('word-search', {
    starterKind: 'matrix',
    statement: `Given an \`m x n\` grid of characters and a string \`word\`, print \`true\` if \`word\` exists in the grid using adjacent horizontal/vertical cells without reusing a cell.

### Input Format
- Line 1: \`m n\`
- Next \`m\` lines: \`n\` space-separated characters
- Last line: \`word\`

### Output Format
- \`true\` or \`false\``,
    constraints: ['1 <= m, n <= 6', '1 <= |word| <= 15'],
    hints: ['Launch 4-directional DFS from every cell matching word[0].', 'Mark cell visited temporarily and restore on backtrack.'],
    testCases: [
      tc(1, '3 4\nA B C E\nS F C S\nA D E E\nABCCED\n', 'true', false, 'Valid path exists.'),
      tc(2, '3 4\nA B C E\nS F C S\nA D E E\nSEE\n', 'true', false, 'Valid path exists.'),
      tc(3, '3 4\nA B C E\nS F C S\nA D E E\nABCB\n', 'false', false, 'Cannot reuse B.'),
      tc(4, '1 1\nA\nA\n', 'true', true),
      tc(5, '1 1\nA\nB\n', 'false', true),
      tc(6, '2 2\nA B\nC D\nABDC\n', 'true', true),
      tc(7, '2 2\nA B\nC D\nABCD\n', 'false', true),
    ],
  }),
];
