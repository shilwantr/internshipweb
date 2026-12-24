import type { Blind75ProblemMeta } from './types';

export const BLIND75_CATEGORIES = [
  'Arrays & Hashing',
  'Two Pointers',
  'Sliding Window',
  'Stack',
  'Binary Search',
  'Linked List',
  'Trees',
  'Tries',
  'Heap / Priority Queue',
  'Backtracking',
  'Graphs',
  'Advanced Graphs',
  '1-D Dynamic Programming',
  '2-D Dynamic Programming',
  'Greedy',
  'Intervals',
  'Math & Geometry',
  'Bit Manipulation',
] as const;

export const BLIND75_CATALOG: Blind75ProblemMeta[] = [
  // 1. Arrays & Hashing (8)
  { id: 1, lcNumber: 217, slug: 'contains-duplicate', title: 'Contains Duplicate', category: 'Arrays & Hashing', patternTag: 'Hash Set', difficulty: 'Easy' },
  { id: 2, lcNumber: 242, slug: 'valid-anagram', title: 'Valid Anagram', category: 'Arrays & Hashing', patternTag: 'Frequency Array', difficulty: 'Easy' },
  { id: 3, lcNumber: 1, slug: 'two-sum', title: 'Two Sum', category: 'Arrays & Hashing', patternTag: 'Hash Map Complement', difficulty: 'Easy' },
  { id: 4, lcNumber: 49, slug: 'group-anagrams', title: 'Group Anagrams', category: 'Arrays & Hashing', patternTag: 'Canonical Key Hashing', difficulty: 'Medium' },
  { id: 5, lcNumber: 347, slug: 'top-k-frequent-elements', title: 'Top K Frequent Elements', category: 'Arrays & Hashing', patternTag: 'Bucket Sort / Heap', difficulty: 'Medium' },
  { id: 6, lcNumber: 271, slug: 'encode-and-decode-strings', title: 'Encode and Decode Strings', category: 'Arrays & Hashing', patternTag: 'Length-Prefix Framing', difficulty: 'Medium' },
  { id: 7, lcNumber: 238, slug: 'product-of-array-except-self', title: 'Product of Array Except Self', category: 'Arrays & Hashing', patternTag: 'Prefix & Suffix Products', difficulty: 'Medium' },
  { id: 8, lcNumber: 128, slug: 'longest-consecutive-sequence', title: 'Longest Consecutive Sequence', category: 'Arrays & Hashing', patternTag: 'Hash Set Sequence Roots', difficulty: 'Medium' },

  // 2. Two Pointers (3)
  { id: 9, lcNumber: 125, slug: 'valid-palindrome', title: 'Valid Palindrome', category: 'Two Pointers', patternTag: 'Opposite-End Pointers', difficulty: 'Easy' },
  { id: 10, lcNumber: 15, slug: '3sum', title: '3Sum', category: 'Two Pointers', patternTag: 'Sort + Two Pointers', difficulty: 'Medium' },
  { id: 11, lcNumber: 11, slug: 'container-with-most-water', title: 'Container With Most Water', category: 'Two Pointers', patternTag: 'Greedy Two Pointers', difficulty: 'Medium' },

  // 3. Sliding Window (4)
  { id: 12, lcNumber: 121, slug: 'best-time-to-buy-and-sell-stock', title: 'Best Time to Buy and Sell Stock', category: 'Sliding Window', patternTag: 'Running Min / Kadane', difficulty: 'Easy' },
  { id: 13, lcNumber: 3, slug: 'longest-substring-without-repeating-characters', title: 'Longest Substring Without Repeating Characters', category: 'Sliding Window', patternTag: 'Variable Window + Map', difficulty: 'Medium' },
  { id: 14, lcNumber: 424, slug: 'longest-repeating-character-replacement', title: 'Longest Repeating Character Replacement', category: 'Sliding Window', patternTag: 'Window Max-Freq Tracking', difficulty: 'Medium' },
  { id: 15, lcNumber: 76, slug: 'minimum-window-substring', title: 'Minimum Window Substring', category: 'Sliding Window', patternTag: 'Shrinkable Coverage Window', difficulty: 'Hard' },

  // 4. Stack (1)
  { id: 16, lcNumber: 20, slug: 'valid-parentheses', title: 'Valid Parentheses', category: 'Stack', patternTag: 'LIFO Bracket Matching', difficulty: 'Easy' },

  // 5. Binary Search (2)
  { id: 17, lcNumber: 153, slug: 'find-minimum-in-rotated-sorted-array', title: 'Find Minimum in Rotated Sorted Array', category: 'Binary Search', patternTag: 'Pivot Binary Search', difficulty: 'Medium' },
  { id: 18, lcNumber: 33, slug: 'search-in-rotated-sorted-array', title: 'Search in Rotated Sorted Array', category: 'Binary Search', patternTag: 'Sorted-Half Elimination', difficulty: 'Medium' },

  // 6. Linked List (6)
  { id: 19, lcNumber: 206, slug: 'reverse-linked-list', title: 'Reverse Linked List', category: 'Linked List', patternTag: 'Iterative Pointer Reversal', difficulty: 'Easy' },
  { id: 20, lcNumber: 21, slug: 'merge-two-sorted-lists', title: 'Merge Two Sorted Lists', category: 'Linked List', patternTag: 'Dummy Head Merge', difficulty: 'Easy' },
  { id: 21, lcNumber: 141, slug: 'linked-list-cycle', title: 'Linked List Cycle', category: 'Linked List', patternTag: 'Floyd Fast & Slow Pointers', difficulty: 'Easy' },
  { id: 22, lcNumber: 143, slug: 'reorder-list', title: 'Reorder List', category: 'Linked List', patternTag: 'Mid + Reverse + Interleave', difficulty: 'Medium' },
  { id: 23, lcNumber: 19, slug: 'remove-nth-node-from-end-of-list', title: 'Remove Nth Node From End of List', category: 'Linked List', patternTag: 'Fixed-Gap Two Pointers', difficulty: 'Medium' },
  { id: 24, lcNumber: 23, slug: 'merge-k-sorted-lists', title: 'Merge k Sorted Lists', category: 'Linked List', patternTag: 'Min-Heap / Divide & Conquer', difficulty: 'Hard' },

  // 7. Trees (11)
  { id: 25, lcNumber: 226, slug: 'invert-binary-tree', title: 'Invert Binary Tree', category: 'Trees', patternTag: 'Tree DFS / BFS Swap', difficulty: 'Easy' },
  { id: 26, lcNumber: 104, slug: 'maximum-depth-of-binary-tree', title: 'Maximum Depth of Binary Tree', category: 'Trees', patternTag: 'Postorder DFS', difficulty: 'Easy' },
  { id: 27, lcNumber: 100, slug: 'same-tree', title: 'Same Tree', category: 'Trees', patternTag: 'Parallel Tree DFS', difficulty: 'Easy' },
  { id: 28, lcNumber: 572, slug: 'subtree-of-another-tree', title: 'Subtree of Another Tree', category: 'Trees', patternTag: 'Tree Matching / Serialization', difficulty: 'Easy' },
  { id: 29, lcNumber: 235, slug: 'lowest-common-ancestor-of-a-binary-search-tree', title: 'Lowest Common Ancestor of a BST', category: 'Trees', patternTag: 'BST Split Point', difficulty: 'Medium' },
  { id: 30, lcNumber: 102, slug: 'binary-tree-level-order-traversal', title: 'Binary Tree Level Order Traversal', category: 'Trees', patternTag: 'Queue BFS', difficulty: 'Medium' },
  { id: 31, lcNumber: 98, slug: 'validate-binary-search-tree', title: 'Validate Binary Search Tree', category: 'Trees', patternTag: 'Min/Max Bounds DFS', difficulty: 'Medium' },
  { id: 32, lcNumber: 230, slug: 'kth-smallest-element-in-a-bst', title: 'Kth Smallest Element in a BST', category: 'Trees', patternTag: 'Inorder Traversal', difficulty: 'Medium' },
  { id: 33, lcNumber: 105, slug: 'construct-binary-tree-from-preorder-and-inorder-traversal', title: 'Construct Binary Tree from Preorder & Inorder', category: 'Trees', patternTag: 'Divide & Conquer + Index Map', difficulty: 'Medium' },
  { id: 34, lcNumber: 124, slug: 'binary-tree-maximum-path-sum', title: 'Binary Tree Maximum Path Sum', category: 'Trees', patternTag: 'Tree DP / Global Max DFS', difficulty: 'Hard' },
  { id: 35, lcNumber: 297, slug: 'serialize-and-deserialize-binary-tree', title: 'Serialize and Deserialize Binary Tree', category: 'Trees', patternTag: 'Preorder / BFS Codec', difficulty: 'Hard' },

  // 8. Tries (3)
  { id: 36, lcNumber: 208, slug: 'implement-trie-prefix-tree', title: 'Implement Trie (Prefix Tree)', category: 'Tries', patternTag: '26-ary Prefix Tree', difficulty: 'Medium' },
  { id: 37, lcNumber: 211, slug: 'design-add-and-search-words-data-structure', title: 'Design Add and Search Words Data Structure', category: 'Tries', patternTag: 'Trie + Wildcard DFS', difficulty: 'Medium' },
  { id: 38, lcNumber: 212, slug: 'word-search-ii', title: 'Word Search II', category: 'Tries', patternTag: 'Trie + Grid Backtracking', difficulty: 'Hard' },

  // 9. Heap / Priority Queue (1)
  { id: 39, lcNumber: 295, slug: 'find-median-from-data-stream', title: 'Find Median from Data Stream', category: 'Heap / Priority Queue', patternTag: 'Two Heaps (Max + Min)', difficulty: 'Hard' },

  // 10. Backtracking (2)
  { id: 40, lcNumber: 39, slug: 'combination-sum', title: 'Combination Sum', category: 'Backtracking', patternTag: 'Unbounded Pick/Skip DFS', difficulty: 'Medium' },
  { id: 41, lcNumber: 79, slug: 'word-search', title: 'Word Search', category: 'Backtracking', patternTag: '4-Dir Grid Backtracking', difficulty: 'Medium' },

  // 11. Graphs (6)
  { id: 42, lcNumber: 200, slug: 'number-of-islands', title: 'Number of Islands', category: 'Graphs', patternTag: 'Grid Flood-Fill DFS/BFS', difficulty: 'Medium' },
  { id: 43, lcNumber: 133, slug: 'clone-graph', title: 'Clone Graph', category: 'Graphs', patternTag: 'Graph DFS/BFS + Visited Map', difficulty: 'Medium' },
  { id: 44, lcNumber: 417, slug: 'pacific-atlantic-water-flow', title: 'Pacific Atlantic Water Flow', category: 'Graphs', patternTag: 'Multi-Source Reverse BFS/DFS', difficulty: 'Medium' },
  { id: 45, lcNumber: 207, slug: 'course-schedule', title: 'Course Schedule', category: 'Graphs', patternTag: 'Topological Sort (Kahn / 3-Color)', difficulty: 'Medium' },
  { id: 46, lcNumber: 261, slug: 'graph-valid-tree', title: 'Graph Valid Tree', category: 'Graphs', patternTag: 'Union-Find / Cycle Check', difficulty: 'Medium' },
  { id: 47, lcNumber: 323, slug: 'number-of-connected-components-in-an-undirected-graph', title: 'Number of Connected Components in an Undirected Graph', category: 'Graphs', patternTag: 'Disjoint Set Union (DSU)', difficulty: 'Medium' },

  // 12. Advanced Graphs (1)
  { id: 48, lcNumber: 269, slug: 'alien-dictionary', title: 'Alien Dictionary', category: 'Advanced Graphs', patternTag: 'Lexicographical Topological Sort', difficulty: 'Hard' },

  // 13. 1-D Dynamic Programming (10)
  { id: 49, lcNumber: 70, slug: 'climbing-stairs', title: 'Climbing Stairs', category: '1-D Dynamic Programming', patternTag: 'Linear Fibonacci DP', difficulty: 'Easy' },
  { id: 50, lcNumber: 198, slug: 'house-robber', title: 'House Robber', category: '1-D Dynamic Programming', patternTag: 'Take / Skip Linear DP', difficulty: 'Medium' },
  { id: 51, lcNumber: 213, slug: 'house-robber-ii', title: 'House Robber II', category: '1-D Dynamic Programming', patternTag: 'Circular Array Split DP', difficulty: 'Medium' },
  { id: 52, lcNumber: 5, slug: 'longest-palindromic-substring', title: 'Longest Palindromic Substring', category: '1-D Dynamic Programming', patternTag: 'Expand Around Center', difficulty: 'Medium' },
  { id: 53, lcNumber: 647, slug: 'palindromic-substrings', title: 'Palindromic Substrings', category: '1-D Dynamic Programming', patternTag: 'Center Expansion Counting', difficulty: 'Medium' },
  { id: 54, lcNumber: 91, slug: 'decode-ways', title: 'Decode Ways', category: '1-D Dynamic Programming', patternTag: '1-or-2 Char Transition DP', difficulty: 'Medium' },
  { id: 55, lcNumber: 322, slug: 'coin-change', title: 'Coin Change', category: '1-D Dynamic Programming', patternTag: 'Unbounded Knapsack Min-DP', difficulty: 'Medium' },
  { id: 56, lcNumber: 152, slug: 'maximum-product-subarray', title: 'Maximum Product Subarray', category: '1-D Dynamic Programming', patternTag: 'Track Running Max & Min', difficulty: 'Medium' },
  { id: 57, lcNumber: 139, slug: 'word-break', title: 'Word Break', category: '1-D Dynamic Programming', patternTag: 'Prefix Segmentation DP', difficulty: 'Medium' },
  { id: 58, lcNumber: 300, slug: 'longest-increasing-subsequence', title: 'Longest Increasing Subsequence', category: '1-D Dynamic Programming', patternTag: 'DP / Patience Binary Search', difficulty: 'Medium' },

  // 14. 2-D Dynamic Programming (2)
  { id: 59, lcNumber: 62, slug: 'unique-paths', title: 'Unique Paths', category: '2-D Dynamic Programming', patternTag: 'Grid Path Counting DP', difficulty: 'Medium' },
  { id: 60, lcNumber: 1143, slug: 'longest-common-subsequence', title: 'Longest Common Subsequence', category: '2-D Dynamic Programming', patternTag: '2D String Alignment DP', difficulty: 'Medium' },

  // 15. Greedy (2)
  { id: 61, lcNumber: 53, slug: 'maximum-subarray', title: 'Maximum Subarray', category: 'Greedy', patternTag: "Kadane's Algorithm", difficulty: 'Medium' },
  { id: 62, lcNumber: 55, slug: 'jump-game', title: 'Jump Game', category: 'Greedy', patternTag: 'Farthest Reachable Index', difficulty: 'Medium' },

  // 16. Intervals (5)
  { id: 63, lcNumber: 57, slug: 'insert-interval', title: 'Insert Interval', category: 'Intervals', patternTag: 'Three-Phase Sweep Merge', difficulty: 'Medium' },
  { id: 64, lcNumber: 56, slug: 'merge-intervals', title: 'Merge Intervals', category: 'Intervals', patternTag: 'Sort by Start + Merge', difficulty: 'Medium' },
  { id: 65, lcNumber: 435, slug: 'non-overlapping-intervals', title: 'Non-overlapping Intervals', category: 'Intervals', patternTag: 'Activity Selection (Sort End)', difficulty: 'Medium' },
  { id: 66, lcNumber: 252, slug: 'meeting-rooms', title: 'Meeting Rooms', category: 'Intervals', patternTag: 'Overlap Sweep', difficulty: 'Easy' },
  { id: 67, lcNumber: 253, slug: 'meeting-rooms-ii', title: 'Meeting Rooms II', category: 'Intervals', patternTag: 'Sweep Line / Min-Heap', difficulty: 'Medium' },

  // 17. Math & Geometry (3)
  { id: 68, lcNumber: 48, slug: 'rotate-image', title: 'Rotate Image', category: 'Math & Geometry', patternTag: 'Transpose + Reverse Rows', difficulty: 'Medium' },
  { id: 69, lcNumber: 54, slug: 'spiral-matrix', title: 'Spiral Matrix', category: 'Math & Geometry', patternTag: '4-Boundary Layer Peel', difficulty: 'Medium' },
  { id: 70, lcNumber: 73, slug: 'set-matrix-zeroes', title: 'Set Matrix Zeroes', category: 'Math & Geometry', patternTag: 'In-Place First-Row/Col Markers', difficulty: 'Medium' },

  // 18. Bit Manipulation (5)
  { id: 71, lcNumber: 191, slug: 'number-of-1-bits', title: 'Number of 1 Bits', category: 'Bit Manipulation', patternTag: 'Brian Kernighan (n & n-1)', difficulty: 'Easy' },
  { id: 72, lcNumber: 338, slug: 'counting-bits', title: 'Counting Bits', category: 'Bit Manipulation', patternTag: 'Bit DP (dp[i>>1] + i&1)', difficulty: 'Easy' },
  { id: 73, lcNumber: 190, slug: 'reverse-bits', title: 'Reverse Bits', category: 'Bit Manipulation', patternTag: '32-Bit Shift & Mask', difficulty: 'Easy' },
  { id: 74, lcNumber: 268, slug: 'missing-number', title: 'Missing Number', category: 'Bit Manipulation', patternTag: 'XOR Cancellation / Gauss Sum', difficulty: 'Easy' },
  { id: 75, lcNumber: 371, slug: 'sum-of-two-integers', title: 'Sum of Two Integers', category: 'Bit Manipulation', patternTag: 'XOR Sum + Shifted Carry', difficulty: 'Medium' },
];
