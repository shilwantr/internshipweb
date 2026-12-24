import type { Blind75ProblemDetail } from '../types';
import { defineProblem, tc } from './helper';

export const GREEDY_INTERVALS_DETAILS: Blind75ProblemDetail[] = [
  defineProblem('maximum-subarray', {
    starterKind: 'array',
    statement: `Given an integer array \`nums\`, find the contiguous subarray with the largest sum and print its sum.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers

### Output Format
- Single integer max sum`,
    constraints: ['1 <= n <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    hints: ["Kadane's algorithm: curr = max(x, curr + x); best = max(best, curr)."],
    testCases: [
      tc(1, '9\n-2 1 -3 4 -1 2 1 -5 4\n', '6', false, '[4, -1, 2, 1] sums to 6.'),
      tc(2, '1\n1\n', '1', false, 'Single element.'),
      tc(3, '5\n5 4 -1 7 8\n', '23', false, 'Entire array.'),
      tc(4, '3\n-3 -2 -1\n', '-1', true),
      tc(5, '4\n-1 -2 -3 -4\n', '-1', true),
      tc(6, '2\n0 0\n', '0', true),
      tc(7, '5\n1 2 -10 4 5\n', '9', true),
    ],
  }),
  defineProblem('jump-game', {
    starterKind: 'array',
    statement: `Given an array \`nums\` where \`nums[i]\` is the max jump length from index \`i\`, print \`true\` if you can reach the last index starting from index \`0\`, else \`false\`.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated non-negative integers

### Output Format
- \`true\` or \`false\``,
    constraints: ['1 <= n <= 10^4', '0 <= nums[i] <= 10^5'],
    hints: ['Track the farthest reachable index greedily while iterating i <= farthest.'],
    testCases: [
      tc(1, '5\n2 3 1 1 4\n', 'true', false, 'Reachable in 2 jumps.'),
      tc(2, '5\n3 2 1 0 4\n', 'false', false, 'Stuck at index 3.'),
      tc(3, '1\n0\n', 'true', false, 'Already at last index.'),
      tc(4, '2\n0 1\n', 'false', true),
      tc(5, '2\n1 0\n', 'true', true),
      tc(6, '4\n2 0 0 0\n', 'false', true),
      tc(7, '4\n2 5 0 0\n', 'true', true),
    ],
  }),
  defineProblem('insert-interval', {
    starterKind: 'intervals',
    statement: `Given \`n\` sorted non-overlapping intervals and a \`newInterval\`, insert and merge if necessary, then print the resulting intervals (one \`start end\` per line).

### Input Format
- Line 1: Integer \`n\`
- Next \`n\` lines: \`start end\`
- Last line: \`newStart newEnd\`

### Output Format
- Merged sorted intervals, one \`start end\` per line`,
    constraints: ['0 <= n <= 10^4'],
    hints: ['Three phases: add intervals strictly before, merge overlapping ones, add intervals strictly after.'],
    testCases: [
      tc(1, '2\n1 3\n6 9\n2 5\n', '1 5\n6 9', false, 'Merges with [1,3].'),
      tc(2, '5\n1 2\n3 5\n6 7\n8 10\n12 16\n4 8\n', '1 2\n3 10\n12 16', false, 'Merges three intervals.'),
      tc(3, '0\n5 7\n', '5 7', false, 'Insert into empty list.'),
      tc(4, '1\n1 5\n2 3\n', '1 5', true),
      tc(5, '1\n1 5\n6 8\n', '1 5\n6 8', true),
      tc(6, '1\n3 5\n0 1\n', '0 1\n3 5', true),
      tc(7, '2\n1 2\n4 5\n2 4\n', '1 5', true),
    ],
  }),
  defineProblem('merge-intervals', {
    starterKind: 'intervals',
    statement: `Given \`n\` intervals, merge all overlapping intervals and print the non-overlapping result sorted by start time.

### Input Format
- Line 1: Integer \`n\`
- Next \`n\` lines: \`start end\`

### Output Format
- One merged interval \`start end\` per line`,
    constraints: ['1 <= n <= 10^4'],
    hints: ['Sort intervals by start time.', 'Merge whenever current.start <= lastMerged.end.'],
    testCases: [
      tc(1, '4\n1 3\n2 6\n8 10\n15 18\n', '1 6\n8 10\n15 18', false, '[1,3] and [2,6] merge.'),
      tc(2, '2\n1 4\n4 5\n', '1 5', false, 'Touching endpoints merge.'),
      tc(3, '1\n5 9\n', '5 9', false, 'Single interval.'),
      tc(4, '2\n1 4\n0 4\n', '0 4', true),
      tc(5, '2\n1 4\n2 3\n', '1 4', true),
      tc(6, '3\n5 6\n1 2\n3 4\n', '1 2\n3 4\n5 6', true),
      tc(7, '3\n1 10\n2 3\n4 5\n', '1 10', true),
    ],
  }),
  defineProblem('non-overlapping-intervals', {
    starterKind: 'intervals',
    statement: `Given \`n\` intervals, print the minimum number of intervals to remove so the rest do not overlap.

### Input Format
- Line 1: Integer \`n\`
- Next \`n\` lines: \`start end\`

### Output Format
- Single integer minimum removals`,
    constraints: ['1 <= n <= 10^5'],
    hints: ['Sort by end time (activity selection) and keep the earliest-finishing non-overlapping intervals.'],
    testCases: [
      tc(1, '4\n1 2\n2 3\n3 4\n1 3\n', '1', false, 'Remove [1,3].'),
      tc(2, '3\n1 2\n1 2\n1 2\n', '2', false, 'Keep only one [1,2].'),
      tc(3, '2\n1 2\n2 3\n', '0', false, 'Already non-overlapping.'),
      tc(4, '1\n0 5\n', '0', true),
      tc(5, '4\n1 100\n11 22\n1 11\n2 12\n', '2', true),
      tc(6, '3\n0 2\n1 3\n2 4\n', '1', true),
      tc(7, '3\n1 5\n2 3\n3 4\n', '1', true),
    ],
  }),
  defineProblem('meeting-rooms', {
    starterKind: 'intervals',
    statement: `Given \`n\` meeting intervals, print \`true\` if a person can attend all meetings without overlap, else \`false\`.

### Input Format
- Line 1: Integer \`n\`
- Next \`n\` lines: \`start end\`

### Output Format
- \`true\` or \`false\``,
    constraints: ['0 <= n <= 10^4'],
    hints: ['Sort by start time and check if any interval[i].start < interval[i-1].end.'],
    testCases: [
      tc(1, '3\n0 30\n5 10\n15 20\n', 'false', false, 'Overlaps with [0,30].'),
      tc(2, '2\n7 10\n2 4\n', 'true', false, 'No overlap.'),
      tc(3, '0\n', 'true', false, 'Zero meetings.'),
      tc(4, '2\n1 5\n5 10\n', 'true', true),
      tc(5, '1\n3 8\n', 'true', true),
      tc(6, '2\n1 6\n5 8\n', 'false', true),
      tc(7, '3\n1 2\n2 3\n3 4\n', 'true', true),
    ],
  }),
  defineProblem('meeting-rooms-ii', {
    starterKind: 'intervals',
    statement: `Given \`n\` meeting intervals, print the minimum number of conference rooms required.

### Input Format
- Line 1: Integer \`n\`
- Next \`n\` lines: \`start end\`

### Output Format
- Single integer min rooms`,
    constraints: ['1 <= n <= 10^4'],
    hints: ['Use a min-heap of end times, or sweep sorted start/end events.'],
    testCases: [
      tc(1, '3\n0 30\n5 10\n15 20\n', '2', false, 'Two overlapping rooms.'),
      tc(2, '2\n7 10\n2 4\n', '1', false, 'Only one room needed.'),
      tc(3, '1\n1 5\n', '1', false, 'Single meeting.'),
      tc(4, '3\n1 5\n5 10\n10 15\n', '1', true),
      tc(5, '3\n1 10\n2 9\n3 8\n', '3', true),
      tc(6, '4\n0 5\n2 6\n5 8\n6 10\n', '2', true),
      tc(7, '2\n1 4\n1 4\n', '2', true),
    ],
  }),
];
