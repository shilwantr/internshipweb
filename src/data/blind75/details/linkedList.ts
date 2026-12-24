import type { Blind75ProblemDetail } from '../types';
import { defineProblem, tc } from './helper';

export const LINKED_LIST_DETAILS: Blind75ProblemDetail[] = [
  defineProblem('reverse-linked-list', {
    starterKind: 'array',
    statement: `Reverse a singly linked list and print its values from head to tail.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers (empty line if n = 0)

### Output Format
- \`n\` space-separated reversed values`,
    constraints: ['0 <= n <= 5000', '-5000 <= val <= 5000'],
    hints: ['Keep prev, curr, and next pointers.', 'Redirect curr->next = prev as you walk forward.'],
    testCases: [
      tc(1, '5\n1 2 3 4 5\n', '5 4 3 2 1', false, 'Full reversal.'),
      tc(2, '2\n1 2\n', '2 1', false, 'Two nodes.'),
      tc(3, '0\n\n', '', false, 'Empty list.'),
      tc(4, '1\n99\n', '99', true),
      tc(5, '3\n-1 0 1\n', '1 0 -1', true),
      tc(6, '4\n7 7 7 7\n', '7 7 7 7', true),
      tc(7, '6\n10 20 30 40 50 60\n', '60 50 40 30 20 10', true),
    ],
  }),
  defineProblem('merge-two-sorted-lists', {
    starterKind: 'array',
    statement: `Merge two sorted linked lists into a single sorted linked list and print the merged values.

### Input Format
- Line 1: Two integers \`n m\`
- Line 2: \`n\` sorted integers (empty if n = 0)
- Line 3: \`m\` sorted integers (empty if m = 0)

### Output Format
- \`n + m\` space-separated sorted integers`,
    constraints: ['0 <= n, m <= 50', '-100 <= val <= 100'],
    hints: ['Use a dummy head node to simplify edge cases.', 'Advance whichever list head has the smaller value.'],
    testCases: [
      tc(1, '3 3\n1 2 4\n1 3 4\n', '1 1 2 3 4 4', false, 'Interleaved merge.'),
      tc(2, '0 0\n\n\n', '', false, 'Both empty.'),
      tc(3, '0 1\n\n0\n', '0', false, 'One empty list.'),
      tc(4, '3 0\n1 5 9\n\n', '1 5 9', true),
      tc(5, '2 2\n-5 -1\n-3 2\n', '-5 -3 -1 2', true),
      tc(6, '4 2\n1 2 3 4\n5 6\n', '1 2 3 4 5 6', true),
      tc(7, '2 4\n10 20\n1 2 3 4\n', '1 2 3 4 10 20', true),
    ],
  }),
  defineProblem('linked-list-cycle', {
    starterKind: 'array',
    statement: `Given a linked list of \`n\` nodes and \`pos\` (the 0-based index the tail connects to, or \`-1\` for no cycle), print \`true\` if a cycle exists else \`false\`.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` node values (empty if n = 0)
- Line 3: Integer \`pos\`

### Output Format
- \`true\` or \`false\``,
    constraints: ['0 <= n <= 10^4', '-1 <= pos < n'],
    hints: ["Use Floyd's tortoise (1 step) and hare (2 steps).", 'If slow and fast pointers meet, there is a cycle.'],
    testCases: [
      tc(1, '4\n3 2 0 -4\n1\n', 'true', false, 'Tail loops back to index 1.'),
      tc(2, '2\n1 2\n0\n', 'true', false, 'Tail loops back to head.'),
      tc(3, '1\n1\n-1\n', 'false', false, 'Single node, no cycle.'),
      tc(4, '0\n\n-1\n', 'false', true),
      tc(5, '1\n1\n0\n', 'true', true),
      tc(6, '5\n1 2 3 4 5\n-1\n', 'false', true),
      tc(7, '5\n1 2 3 4 5\n4\n', 'true', true),
    ],
  }),
  defineProblem('reorder-list', {
    starterKind: 'array',
    statement: `Reorder a linked list \`L0 -> L1 -> ... -> Ln-1 -> Ln\` to \`L0 -> Ln -> L1 -> Ln-1 -> ...\` and print the resulting values.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers

### Output Format
- \`n\` reordered space-separated integers`,
    constraints: ['1 <= n <= 5 * 10^4', '1 <= val <= 1000'],
    hints: ['Find the middle using slow/fast pointers.', 'Reverse the second half and interleave the two halves.'],
    testCases: [
      tc(1, '4\n1 2 3 4\n', '1 4 2 3', false, 'Even length.'),
      tc(2, '5\n1 2 3 4 5\n', '1 5 2 4 3', false, 'Odd length.'),
      tc(3, '1\n10\n', '10', false, 'Single node.'),
      tc(4, '2\n1 2\n', '1 2', true),
      tc(5, '3\n1 2 3\n', '1 3 2', true),
      tc(6, '6\n1 2 3 4 5 6\n', '1 6 2 5 3 4', true),
      tc(7, '7\n10 20 30 40 50 60 70\n', '10 70 20 60 30 50 40', true),
    ],
  }),
  defineProblem('remove-nth-node-from-end-of-list', {
    starterKind: 'array',
    statement: `Remove the \`k\`-th node from the end of a singly linked list and print the remaining values.

### Input Format
- Line 1: Two integers \`n k\`
- Line 2: \`n\` space-separated integers

### Output Format
- Remaining space-separated values (empty if list becomes empty)`,
    constraints: ['1 <= n <= 30', '1 <= k <= n'],
    hints: ['Use a dummy node and advance a fast pointer k steps ahead.', 'Move slow and fast together until fast reaches the tail.'],
    testCases: [
      tc(1, '5 2\n1 2 3 4 5\n', '1 2 3 5', false, 'Removes 4.'),
      tc(2, '1 1\n1\n', '', false, 'List becomes empty.'),
      tc(3, '2 1\n1 2\n', '1', false, 'Removes tail.'),
      tc(4, '2 2\n1 2\n', '2', true),
      tc(5, '5 5\n1 2 3 4 5\n', '2 3 4 5', true),
      tc(6, '3 2\n10 20 30\n', '10 30', true),
      tc(7, '4 1\n5 6 7 8\n', '5 6 7', true),
    ],
  }),
  defineProblem('merge-k-sorted-lists', {
    starterKind: 'array',
    statement: `Merge \`k\` sorted linked lists into one sorted list and print the merged values.

### Input Format
- Line 1: Integer \`k\`
- Next \`k\` lines: Each line starts with list length \`m\`, followed by \`m\` sorted integers

### Output Format
- All merged integers in non-decreasing order separated by spaces`,
    constraints: ['0 <= k <= 10^4', '0 <= total nodes <= 10^4'],
    hints: ['Push the head of each non-empty list into a min-heap.', 'Alternatively, merge lists pairwise with divide & conquer.'],
    testCases: [
      tc(1, '3\n3 1 4 5\n3 1 3 4\n2 2 6\n', '1 1 2 3 4 4 5 6', false, 'Three sorted lists.'),
      tc(2, '0\n', '', false, 'Zero lists.'),
      tc(3, '1\n0\n', '', false, 'Single empty list.'),
      tc(4, '2\n2 -5 0\n2 -3 4\n', '-5 -3 0 4', true),
      tc(5, '3\n1 9\n1 1\n1 5\n', '1 5 9', true),
      tc(6, '2\n0\n3 1 2 3\n', '1 2 3', true),
      tc(7, '4\n1 4\n1 3\n1 2\n1 1\n', '1 2 3 4', true),
    ],
  }),
];
