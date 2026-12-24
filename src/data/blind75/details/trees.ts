import type { Blind75ProblemDetail } from '../types';
import { defineProblem, tc } from './helper';

export const TREES_DETAILS: Blind75ProblemDetail[] = [
  defineProblem('invert-binary-tree', {
    starterKind: 'tree',
    statement: `Invert a binary tree (swap left and right subtrees of every node) and print the level-order traversal (trimming trailing \`null\`s).

### Input Format
- Line 1: Space-separated level-order tokens (\`null\` for empty nodes)

### Output Format
- Space-separated level-order tokens of the inverted tree`,
    constraints: ['0 <= nodes <= 100', '-100 <= val <= 100'],
    hints: ['Recursively swap node.left and node.right.', 'Level-order BFS queue also works cleanly.'],
    testCases: [
      tc(1, '4 2 7 1 3 6 9\n', '4 7 2 9 6 3 1', false, 'Full balanced tree inverted.'),
      tc(2, '2 1 3\n', '2 3 1', false, 'Simple 3-node tree.'),
      tc(3, '\n', '', false, 'Empty tree.'),
      tc(4, '1\n', '1', true),
      tc(5, '1 2 null\n', '1 null 2', true),
      tc(6, '1 null 2\n', '1 2', true),
      tc(7, '5 3 8 1 4 7 9\n', '5 8 3 9 7 4 1', true),
    ],
  }),
  defineProblem('maximum-depth-of-binary-tree', {
    starterKind: 'tree',
    statement: `Given a binary tree in level-order format, print its maximum depth (number of nodes along the longest root-to-leaf path).

### Input Format
- Line 1: Space-separated level-order tokens (\`null\` for empty nodes)

### Output Format
- Single integer depth`,
    constraints: ['0 <= nodes <= 10^4'],
    hints: ['Base case: null node has depth 0.', 'Return 1 + max(depth(left), depth(right)).'],
    testCases: [
      tc(1, '3 9 20 null null 15 7\n', '3', false, 'Longest path is 3 -> 20 -> 15/7.'),
      tc(2, '1 null 2\n', '2', false, 'Right-skewed 2-node tree.'),
      tc(3, '\n', '0', false, 'Empty tree.'),
      tc(4, '1\n', '1', true),
      tc(5, '1 2 null 3 null 4\n', '4', true),
      tc(6, '1 2 3 4 5 6 7\n', '3', true),
      tc(7, '1 2 3 null null 4\n', '3', true),
    ],
  }),
  defineProblem('same-tree', {
    starterKind: 'tree',
    statement: `Given two binary trees in level-order format (one per line), print \`true\` if they are structurally identical with the same node values, else \`false\`.

### Input Format
- Line 1: Tree \`p\` level-order tokens
- Line 2: Tree \`q\` level-order tokens

### Output Format
- \`true\` or \`false\``,
    constraints: ['0 <= nodes <= 100'],
    hints: ['If both nodes are null, return true; if only one is null or values differ, return false.', 'Recurse on both left and right children.'],
    testCases: [
      tc(1, '1 2 3\n1 2 3\n', 'true', false, 'Identical trees.'),
      tc(2, '1 2\n1 null 2\n', 'false', false, 'Different structures.'),
      tc(3, '1 2 1\n1 1 2\n', 'false', false, 'Different node placement.'),
      tc(4, '\n\n', 'true', true),
      tc(5, '1\n1\n', 'true', true),
      tc(6, '1\n\n', 'false', true),
      tc(7, '1 2 3 4\n1 2 3 5\n', 'false', true),
    ],
  }),
  defineProblem('subtree-of-another-tree', {
    starterKind: 'tree',
    statement: `Given two binary trees \`root\` and \`subRoot\`, print \`true\` if there is a subtree of \`root\` identical to \`subRoot\`, else \`false\`.

### Input Format
- Line 1: \`root\` level-order tokens
- Line 2: \`subRoot\` level-order tokens

### Output Format
- \`true\` or \`false\``,
    constraints: ['1 <= nodes(root) <= 2000', '1 <= nodes(subRoot) <= 1000'],
    hints: ['Check isSameTree(node, subRoot) at each node of root.', 'Or serialize both trees with delimiters and check substring.'],
    testCases: [
      tc(1, '3 4 5 1 2\n4 1 2\n', 'true', false, 'Left subtree matches subRoot.'),
      tc(2, '3 4 5 1 2 null null null null 0\n4 1 2\n', 'false', false, 'Extra node 0 prevents match.'),
      tc(3, '1 1\n1\n', 'true', false, 'Single-node leaf matches.'),
      tc(4, '1 2 3\n1 2 3\n', 'true', true),
      tc(5, '1 2 3\n2 3\n', 'false', true),
      tc(6, '5\n5\n', 'true', true),
      tc(7, '5\n6\n', 'false', true),
    ],
  }),
  defineProblem('lowest-common-ancestor-of-a-binary-search-tree', {
    starterKind: 'tree',
    statement: `Given a BST in level-order format and two node values \`p\` and \`q\`, print the value of their lowest common ancestor (LCA).

### Input Format
- Line 1: BST level-order tokens
- Line 2: Two integers \`p q\`

### Output Format
- Single integer LCA value`,
    constraints: ['2 <= nodes <= 10^5', 'All node values are unique', 'p and q exist in the BST'],
    hints: ['Walk down from root: if both p, q < cur go left; if both > cur go right.', 'The first split node is the LCA.'],
    testCases: [
      tc(1, '6 2 8 0 4 7 9 null null 3 5\n2 8\n', '6', false, 'Split at root 6.'),
      tc(2, '6 2 8 0 4 7 9 null null 3 5\n2 4\n', '2', false, '2 is an ancestor of itself and 4.'),
      tc(3, '2 1\n2 1\n', '2', false, 'Two-node BST.'),
      tc(4, '6 2 8 0 4 7 9 null null 3 5\n3 5\n', '4', true),
      tc(5, '6 2 8 0 4 7 9 null null 3 5\n7 9\n', '8', true),
      tc(6, '6 2 8 0 4 7 9 null null 3 5\n0 9\n', '6', true),
      tc(7, '5 3 7 1 4\n1 4\n', '3', true),
    ],
  }),
  defineProblem('binary-tree-level-order-traversal', {
    starterKind: 'tree',
    statement: `Given a binary tree in level-order format, print its nodes level by level, one level per line.

### Input Format
- Line 1: Level-order tokens

### Output Format
- One line per depth level with space-separated integers`,
    constraints: ['0 <= nodes <= 2000'],
    hints: ['Use a BFS queue and process queue.size() nodes per level.'],
    testCases: [
      tc(1, '3 9 20 null null 15 7\n', '3\n9 20\n15 7', false, 'Three levels.'),
      tc(2, '1\n', '1', false, 'Single node.'),
      tc(3, '\n', '', false, 'Empty tree.'),
      tc(4, '1 2 3 4 5\n', '1\n2 3\n4 5', true),
      tc(5, '1 null 2 null 3\n', '1\n2\n3', true),
      tc(6, '10 20 null 30\n', '10\n20\n30', true),
      tc(7, '5 4 6 3 null null 7\n', '5\n4 6\n3 7', true),
    ],
  }),
  defineProblem('validate-binary-search-tree', {
    starterKind: 'tree',
    statement: `Given a binary tree in level-order format, print \`true\` if it is a valid BST (strictly left < node < right), else \`false\`.

### Input Format
- Line 1: Level-order tokens

### Output Format
- \`true\` or \`false\``,
    constraints: ['1 <= nodes <= 10^4', '-2^31 <= val <= 2^31 - 1'],
    hints: ['Pass (low, high) 64-bit bounds down during DFS.', 'Require strictly low < node.val < high.'],
    testCases: [
      tc(1, '2 1 3\n', 'true', false, 'Valid 3-node BST.'),
      tc(2, '5 1 4 null null 3 6\n', 'false', false, '4 is in the right subtree of 5.'),
      tc(3, '1 1\n', 'false', false, 'Duplicate values violate strict BST.'),
      tc(4, '1\n', 'true', true),
      tc(5, '5 4 6 null null 3 7\n', 'false', true),
      tc(6, '2147483647\n', 'true', true),
      tc(7, '10 5 15 null null 12 20\n', 'true', true),
    ],
  }),
  defineProblem('kth-smallest-element-in-a-bst', {
    starterKind: 'tree',
    statement: `Given a valid BST in level-order format and an integer \`k\`, print the \`k\`-th smallest value (1-indexed).

### Input Format
- Line 1: BST level-order tokens
- Line 2: Integer \`k\`

### Output Format
- Single integer value`,
    constraints: ['1 <= k <= nodes <= 10^4'],
    hints: ['Inorder traversal of a BST visits values in sorted ascending order.', 'Stop early as soon as you visit the k-th node.'],
    testCases: [
      tc(1, '3 1 4 null 2\n1\n', '1', false, 'Smallest element.'),
      tc(2, '5 3 6 2 4 null null 1\n3\n', '3', false, 'Sorted order: 1,2,3,4,5,6.'),
      tc(3, '1\n1\n', '1', false, 'Single node.'),
      tc(4, '3 1 4 null 2\n4\n', '4', true),
      tc(5, '5 3 6 2 4 null null 1\n6\n', '6', true),
      tc(6, '2 1 3\n2\n', '2', true),
      tc(7, '4 2 6 1 3 5 7\n5\n', '5', true),
    ],
  }),
  defineProblem('construct-binary-tree-from-preorder-and-inorder-traversal', {
    starterKind: 'tree',
    statement: `Given \`preorder\` and \`inorder\` traversals of a binary tree with unique values, rebuild the tree and print its level-order representation.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` preorder integers
- Line 3: \`n\` inorder integers

### Output Format
- Level-order tokens of the rebuilt tree`,
    constraints: ['1 <= n <= 3000', 'All values are unique'],
    hints: ['The first element in preorder is the root.', 'Use a hash map of inorder indices to split left/right subtrees in O(1).'],
    testCases: [
      tc(1, '5\n3 9 20 15 7\n9 3 15 20 7\n', '3 9 20 null null 15 7', false, 'Standard rebuild.'),
      tc(2, '1\n-1\n-1\n', '-1', false, 'Single node.'),
      tc(3, '3\n1 2 3\n2 1 3\n', '1 2 3', false, 'Balanced 3-node tree.'),
      tc(4, '3\n1 2 3\n3 2 1\n', '1 2 null 3', true),
      tc(5, '3\n1 2 3\n1 2 3\n', '1 null 2 null 3', true),
      tc(6, '4\n4 2 1 3\n1 2 3 4\n', '4 2 null 1 3', true),
      tc(7, '2\n2 1\n1 2\n', '2 1', true),
    ],
  }),
  defineProblem('binary-tree-maximum-path-sum', {
    starterKind: 'tree',
    statement: `A path in a binary tree is any sequence of nodes with edges between adjacent nodes (not necessarily passing through the root). Print the maximum path sum.

### Input Format
- Line 1: Level-order tokens

### Output Format
- Single integer max path sum`,
    constraints: ['1 <= nodes <= 3 * 10^4', '-1000 <= val <= 1000'],
    hints: ['At each node, clamp negative child gains to 0.', 'Update global max with (node + leftGain + rightGain), return (node + max(leftGain, rightGain)).'],
    testCases: [
      tc(1, '1 2 3\n', '6', false, '2 -> 1 -> 3 = 6.'),
      tc(2, '-10 9 20 null null 15 7\n', '42', false, '15 -> 20 -> 7 = 42.'),
      tc(3, '-3\n', '-3', false, 'Single negative node.'),
      tc(4, '2 -1\n', '2', true),
      tc(5, '-2 -1 -3\n', '-1', true),
      tc(6, '5 4 8 11 null 13 4 7 2\n', '48', true),
      tc(7, '1 -2 -3 1 3 -2 null -1\n', '3', true),
    ],
  }),
  defineProblem('serialize-and-deserialize-binary-tree', {
    starterKind: 'tree',
    statement: `Serialize a binary tree to a string representation, deserialize it back into a tree, and print its level-order tokens (trimming trailing \`null\`s).

### Input Format
- Line 1: Level-order tokens

### Output Format
- Reconstructed level-order tokens`,
    constraints: ['0 <= nodes <= 10^4', '-1000 <= val <= 1000'],
    hints: ['Preorder DFS with explicit null markers uniquely encodes any binary tree.', 'Queue-based BFS serialization works identically well.'],
    testCases: [
      tc(1, '1 2 3 null null 4 5\n', '1 2 3 null null 4 5', false, 'Round-trip preserves structure.'),
      tc(2, '\n', '', false, 'Empty tree.'),
      tc(3, '42\n', '42', false, 'Single node.'),
      tc(4, '1 -2 3\n', '1 -2 3', true),
      tc(5, '1 null 2 null 3\n', '1 null 2 null 3', true),
      tc(6, '1 2 null 3 null 4\n', '1 2 null 3 null 4', true),
      tc(7, '0 0 0\n', '0 0 0', true),
    ],
  }),
];
