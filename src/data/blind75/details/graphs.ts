import type { Blind75ProblemDetail } from '../types';
import { defineProblem, tc } from './helper';

export const GRAPHS_DETAILS: Blind75ProblemDetail[] = [
  defineProblem('number-of-islands', {
    starterKind: 'matrix',
    statement: `Given an \`m x n\` binary grid of \`1\` (land) and \`0\` (water), print the number of connected islands (4-directional).

### Input Format
- Line 1: \`m n\`
- Next \`m\` lines: \`n\` space-separated \`0\`/\`1\` characters

### Output Format
- Single integer count`,
    constraints: ['1 <= m, n <= 300'],
    hints: ['Run DFS/BFS flood-fill from every unvisited 1 and increment count.'],
    testCases: [
      tc(1, '4 5\n1 1 1 1 0\n1 1 0 1 0\n1 1 0 0 0\n0 0 0 0 0\n', '1', false, 'One large island.'),
      tc(2, '4 5\n1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1\n', '3', false, 'Three separate islands.'),
      tc(3, '1 1\n0\n', '0', false, 'Water only.'),
      tc(4, '1 1\n1\n', '1', true),
      tc(5, '2 2\n1 0\n0 1\n', '2', true),
      tc(6, '3 3\n1 1 1\n0 1 0\n1 1 1\n', '1', true),
      tc(7, '2 3\n0 0 0\n0 0 0\n', '0', true),
    ],
  }),
  defineProblem('clone-graph', {
    starterKind: 'graph',
    statement: `Deep-copy an undirected graph given as \`V\` vertices (1-indexed) and \`E\` edges. Print the sorted adjacency list lines \`u: v1 v2 ...\` of the cloned graph.

### Input Format
- Line 1: \`V E\`
- Next \`E\` lines: \`u v\`

### Output Format
- For each vertex \`1..V\`, print \`u: <sorted neighbors>\``,
    constraints: ['0 <= V <= 100'],
    hints: ['Map each original node to its cloned copy to handle cycles cleanly.'],
    testCases: [
      tc(1, '4 4\n1 2\n2 3\n3 4\n4 1\n', '1: 2 4\n2: 1 3\n3: 2 4\n4: 1 3', false, '4-cycle cloned.'),
      tc(2, '1 0\n', '1:', false, 'Single isolated node.'),
      tc(3, '0 0\n', '', false, 'Empty graph.'),
      tc(4, '2 1\n1 2\n', '1: 2\n2: 1', true),
      tc(5, '3 3\n1 2\n2 3\n1 3\n', '1: 2 3\n2: 1 3\n3: 1 2', true),
      tc(6, '3 2\n1 2\n2 3\n', '1: 2\n2: 1 3\n3: 2', true),
      tc(7, '4 3\n1 2\n1 3\n1 4\n', '1: 2 3 4\n2: 1\n3: 1\n4: 1', true),
    ],
  }),
  defineProblem('pacific-atlantic-water-flow', {
    starterKind: 'matrix',
    compareMode: 'unordered_lines',
    statement: `Given an \`m x n\` grid of heights, water flows to adjacent cells of equal or lower height. Pacific borders top/left; Atlantic borders bottom/right. Print all coordinates \`r c\` that can reach both oceans.

### Input Format
- Line 1: \`m n\`
- Next \`m\` lines: \`n\` space-separated integers

### Output Format
- One \`r c\` pair per line`,
    constraints: ['1 <= m, n <= 200', '0 <= height <= 10^5'],
    hints: ['Reverse the flow: run DFS/BFS uphill from both oceans separately and take the intersection.'],
    testCases: [
      tc(1, '5 5\n1 2 2 3 5\n3 2 3 4 4\n2 4 5 3 1\n6 7 1 4 5\n5 1 1 2 4\n', '0 4\n1 3\n1 4\n2 2\n3 0\n3 1\n4 0', false, 'Seven ridge cells.'),
      tc(2, '1 1\n1\n', '0 0', false, 'Single cell touches both oceans.'),
      tc(3, '2 2\n1 2\n2 1\n', '0 1\n1 0', false, 'Anti-diagonal peaks.'),
      tc(4, '2 2\n1 1\n1 1\n', '0 0\n0 1\n1 0\n1 1', true),
      tc(5, '1 3\n1 2 3\n', '0 0\n0 1\n0 2', true),
      tc(6, '3 1\n3\n2\n1\n', '0 0\n1 0\n2 0', true),
      tc(7, '2 3\n1 3 1\n1 3 1\n', '0 1\n1 1', true),
    ],
  }),
  defineProblem('course-schedule', {
    starterKind: 'graph',
    statement: `There are \`numCourses\` courses labeled \`0..numCourses-1\` and prerequisite pairs \`a b\` (must take \`b\` before \`a\`). Print \`true\` if all courses can be finished, else \`false\`.

### Input Format
- Line 1: \`numCourses E\`
- Next \`E\` lines: \`a b\`

### Output Format
- \`true\` or \`false\``,
    constraints: ['1 <= numCourses <= 2000', '0 <= E <= 5000'],
    hints: ["Detect cycles using Kahn's topological sort (BFS in-degrees) or 3-color DFS."],
    testCases: [
      tc(1, '2 1\n1 0\n', 'true', false, 'Take 0 then 1.'),
      tc(2, '2 2\n1 0\n0 1\n', 'false', false, 'Cycle between 0 and 1.'),
      tc(3, '1 0\n', 'true', false, 'Single course.'),
      tc(4, '4 3\n1 0\n2 1\n3 2\n', 'true', true),
      tc(5, '4 4\n1 0\n2 1\n3 2\n1 3\n', 'false', true),
      tc(6, '5 2\n1 0\n3 2\n', 'true', true),
      tc(7, '1 1\n0 0\n', 'false', true),
    ],
  }),
  defineProblem('graph-valid-tree', {
    starterKind: 'graph',
    statement: `Given \`n\` nodes (\`0..n-1\`) and \`E\` undirected edges, print \`true\` if the edges form a valid tree (connected and acyclic), else \`false\`.

### Input Format
- Line 1: \`n E\`
- Next \`E\` lines: \`u v\`

### Output Format
- \`true\` or \`false\``,
    constraints: ['1 <= n <= 2000', '0 <= E <= 5000'],
    hints: ['A valid tree on n nodes must have exactly n - 1 edges and be fully connected.', 'Use Union-Find (DSU) to detect any cycle.'],
    testCases: [
      tc(1, '5 4\n0 1\n0 2\n0 3\n1 4\n', 'true', false, 'Connected acyclic tree.'),
      tc(2, '5 5\n0 1\n1 2\n2 3\n1 3\n1 4\n', 'false', false, 'Contains cycle.'),
      tc(3, '1 0\n', 'true', false, 'Single node is a tree.'),
      tc(4, '4 2\n0 1\n2 3\n', 'false', true),
      tc(5, '2 1\n0 1\n', 'true', true),
      tc(6, '3 3\n0 1\n1 2\n0 2\n', 'false', true),
      tc(7, '4 3\n0 1\n1 2\n2 3\n', 'true', true),
    ],
  }),
  defineProblem('number-of-connected-components-in-an-undirected-graph', {
    starterKind: 'graph',
    statement: `Given \`n\` nodes (\`0..n-1\`) and \`E\` undirected edges, print the number of connected components.

### Input Format
- Line 1: \`n E\`
- Next \`E\` lines: \`u v\`

### Output Format
- Single integer component count`,
    constraints: ['1 <= n <= 2000', '0 <= E <= 5000'],
    hints: ['Initialize Union-Find with n components and decrement whenever two different sets merge.'],
    testCases: [
      tc(1, '5 3\n0 1\n1 2\n3 4\n', '2', false, 'Components {0,1,2} and {3,4}.'),
      tc(2, '5 4\n0 1\n1 2\n2 3\n3 4\n', '1', false, 'Single component.'),
      tc(3, '4 0\n', '4', false, 'All isolated.'),
      tc(4, '1 0\n', '1', true),
      tc(5, '6 2\n0 1\n2 3\n', '4', true),
      tc(6, '3 3\n0 1\n1 2\n0 2\n', '1', true),
      tc(7, '5 2\n0 4\n1 3\n', '3', true),
    ],
  }),
  defineProblem('alien-dictionary', {
    starterKind: 'string',
    statement: `Given a list of words sorted lexicographically in an unknown alien language, derive a valid character ordering (print empty line if invalid / cycle / prefix violation).

### Input Format
- Line 1: Integer \`n\`
- Next \`n\` lines: One word per line

### Output Format
- String of unique characters in valid topological order (or empty line)`,
    constraints: ['1 <= n <= 100', '1 <= |word| <= 100'],
    hints: ['Compare adjacent words to add directed edge c1 -> c2 at their first differing index.', 'Reject if word1 is longer and word2 is a prefix of word1.'],
    testCases: [
      tc(1, '5\nwrt\nwrf\ner\nett\nrftt\n', 'wertf', false, 'Unique valid ordering.'),
      tc(2, '2\nz\nx\n', 'zx', false, 'Simple pair.'),
      tc(3, '3\nz\nx\nz\n', '', false, 'Cycle makes ordering invalid.'),
      tc(4, '2\nabc\nab\n', '', true),
      tc(5, '1\nz\n', 'z', true),
      tc(6, '2\na\na\n', 'a', true),
      tc(7, '3\nbaa\nabcd\nabca\n', 'bdac', true),
    ],
  }),
];
