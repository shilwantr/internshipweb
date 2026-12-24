import type { Blind75ProblemDetail } from '../types';
import { defineProblem, tc } from './helper';

export const ARRAYS_HASHING_DETAILS: Blind75ProblemDetail[] = [
  defineProblem('contains-duplicate', {
    starterKind: 'array',
    statement: `Given an integer array \`nums\`, print \`true\` if any value appears at least twice in the array, and \`false\` if every element is distinct.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers

### Output Format
- \`true\` or \`false\``,
    constraints: ['1 <= n <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    hints: ['Track seen numbers in a hash set.', 'Return true immediately on the first repeated element.'],
    testCases: [
      tc(1, '4\n1 2 3 1\n', 'true', false, '1 appears twice.'),
      tc(2, '4\n1 2 3 4\n', 'false', false, 'All elements are distinct.'),
      tc(3, '10\n1 1 1 3 3 4 3 2 4 2\n', 'true', false, 'Multiple duplicates exist.'),
      tc(4, '1\n42\n', 'false', true),
      tc(5, '2\n-1000000000 -1000000000\n', 'true', true),
      tc(6, '3\n0 -1 1\n', 'false', true),
      tc(7, '5\n5 4 3 2 5\n', 'true', true),
    ],
  }),
  defineProblem('valid-anagram', {
    starterKind: 'string',
    statement: `Given two strings \`s\` and \`t\`, print \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise.

### Input Format
- Line 1: String \`s\`
- Line 2: String \`t\`

### Output Format
- \`true\` or \`false\``,
    constraints: ['1 <= |s|, |t| <= 5 * 10^4', 's and t consist of lowercase English letters'],
    hints: ['Lengths must match first.', 'Use a 26-element frequency array: increment for s, decrement for t.'],
    testCases: [
      tc(1, 'anagram\nnagaram\n', 'true', false, 'Same character counts.'),
      tc(2, 'rat\ncar\n', 'false', false, 't lacks t and s lacks c.'),
      tc(3, 'a\na\n', 'true', false, 'Single matching character.'),
      tc(4, 'ab\na\n', 'false', true),
      tc(5, 'aacc\nccac\n', 'false', true),
      tc(6, 'listen\nsilent\n', 'true', true),
      tc(7, 'zzzz\nzzzz\n', 'true', true),
    ],
  }),
  defineProblem('two-sum', {
    starterCode: {
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long target;
    if (!(cin >> n >> target)) return 0;
    vector<long long> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];

    // TODO: Write your solution and print "i j"
    return 0;
}`,
      c: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n; long long target;
    if (scanf("%d %lld", &n, &target) != 2) return 0;
    long long *nums = (long long *)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &nums[i]);

    // TODO: Write your solution and print "i j"
    free(nums);
    return 0;
}`,
      java: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        long target = Long.parseLong(st.nextToken());
        st = new StringTokenizer(br.readLine());
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) nums[i] = Long.parseLong(st.nextToken());

        // TODO: Write your solution and print "i j"
    }
}`,
      python: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    n, target = int(data[0]), int(data[1])
    nums = list(map(int, data[2:2 + n]))
    # TODO: Write your solution and print "i j"

if __name__ == "__main__":
    solve()
`,
    },
    statement: `Given an array of integers \`nums\` and an integer \`target\`, print the **0-based indices** (in ascending order) of the two numbers such that they add up to \`target\`.

### Input Format
- Line 1: Two integers \`n\` and \`target\`
- Line 2: \`n\` space-separated integers

### Output Format
- Two space-separated integers \`i j\` (\`i < j\`)`,
    constraints: ['2 <= n <= 10^4', '-10^9 <= nums[i], target <= 10^9', 'Exactly one valid solution exists'],
    hints: ["Store each number's index in a hash map as you iterate.", 'Check if (target - nums[i]) already exists before inserting nums[i].'],
    testCases: [
      tc(1, '4 9\n2 7 11 15\n', '0 1', false, 'nums[0] + nums[1] == 2 + 7 == 9'),
      tc(2, '3 6\n3 2 4\n', '1 2', false, 'nums[1] + nums[2] == 2 + 4 == 6'),
      tc(3, '2 6\n3 3\n', '0 1', false, 'Duplicate values at distinct indices'),
      tc(4, '5 -8\n-1 -2 -3 -4 -5\n', '2 4', true),
      tc(5, '4 0\n0 4 3 0\n', '0 3', true),
      tc(6, '6 1000000000\n500000000 1 2 3 4 500000000\n', '0 5', true),
      tc(7, '5 7\n10 -3 4 9 1\n', '0 1', true),
    ],
  }),
  defineProblem('group-anagrams', {
    starterKind: 'string',
    compareMode: 'unordered_lines',
    statement: `Given \`n\` strings, group all anagrams together. Print each group as space-separated sorted words, one group per line.

### Input Format
- Line 1: Integer \`n\`
- Next \`n\` lines: One lowercase string per line

### Output Format
- One anagram group per line, words separated by spaces`,
    constraints: ['1 <= n <= 10^4', '0 <= |strs[i]| <= 100'],
    hints: ['Build a canonical key using sorted characters or a 26-count tuple.', 'Use a hash map from canonical key to list of strings.'],
    testCases: [
      tc(1, '6\neat\ntea\ntan\nate\nnat\nbat\n', 'ate eat tea\nnat tan\nbat', false, 'Three anagram groups.'),
      tc(2, '1\n\n', '', false, 'Single empty string.'),
      tc(3, '1\na\n', 'a', false, 'Single character string.'),
      tc(4, '4\nab\nba\ncd\ndc\n', 'ab ba\ncd dc', true),
      tc(5, '3\nabc\nbca\ncab\n', 'abc bca cab', true),
      tc(6, '3\na\nb\nc\n', 'a\nb\nc', true),
      tc(7, '4\ndog\ngod\nrat\ntar\n', 'dog god\nrat tar', true),
    ],
  }),
  defineProblem('top-k-frequent-elements', {
    starterKind: 'array',
    compareMode: 'unordered_tokens',
    statement: `Given an integer array \`nums\` and an integer \`k\`, print the \`k\` most frequent elements.

### Input Format
- Line 1: Two integers \`n\` and \`k\`
- Line 2: \`n\` space-separated integers

### Output Format
- \`k\` space-separated integers`,
    constraints: ['1 <= n <= 10^5', '-10^4 <= nums[i] <= 10^4', 'Answer is guaranteed unique'],
    hints: ['Count frequencies with a hash map.', 'Use bucket sort indexed by frequency (0..n) for O(n) time.'],
    testCases: [
      tc(1, '6 2\n1 1 1 2 2 3\n', '1 2', false, '1 occurs 3x, 2 occurs 2x.'),
      tc(2, '1 1\n1\n', '1', false, 'Single element.'),
      tc(3, '7 2\n4 4 4 -1 -1 2 3\n', '4 -1', false, 'Works with negative integers.'),
      tc(4, '5 1\n9 9 8 7 6\n', '9', true),
      tc(5, '4 2\n5 5 6 6\n', '5 6', true),
      tc(6, '8 3\n1 1 1 2 2 3 3 3\n', '1 3 2', true),
      tc(7, '3 3\n10 20 30\n', '10 20 30', true),
    ],
  }),
  defineProblem('encode-and-decode-strings', {
    starterKind: 'string',
    statement: `Design an encoding/decoding scheme for a list of strings. Read \`n\` strings, encode them to a single string, decode them back, and print each decoded string on its own line.

### Input Format
- Line 1: Integer \`n\`
- Next \`n\` lines: One string per line (may contain \`#\`, spaces, or digits)

### Output Format
- \`n\` lines containing the exact decoded strings`,
    constraints: ['0 <= n <= 200', '0 <= |strs[i]| <= 200'],
    hints: ['Use length-prefix framing: `<length>#<string>`.', 'Parse digits up to `#` to know exactly how many characters to read.'],
    testCases: [
      tc(1, '4\nlint\ncode\nlove\nyou\n', 'lint\ncode\nlove\nyou', false, 'Standard strings.'),
      tc(2, '2\nwe#say\n3#hi\n', 'we#say\n3#hi', false, 'Strings containing delimiter characters.'),
      tc(3, '1\n\n', '', false, 'Empty string inside list.'),
      tc(4, '0\n', '', true),
      tc(5, '3\nhello world\nfoo  bar\n#\n', 'hello world\nfoo  bar\n#', true),
      tc(6, '2\n123\n456\n', '123\n456', true),
      tc(7, '3\na\n\nb\n', 'a\n\nb', true),
    ],
  }),
  defineProblem('product-of-array-except-self', {
    starterKind: 'array',
    statement: `Given an integer array \`nums\`, print an array \`answer\` where \`answer[i]\` equals the product of all elements except \`nums[i]\`, without using division.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers

### Output Format
- \`n\` space-separated integers`,
    constraints: ['2 <= n <= 10^5', '-30 <= nums[i] <= 30', 'All products fit in 32-bit signed int'],
    hints: ['Compute prefix products in a forward pass.', 'Multiply by running suffix products in a backward pass.'],
    testCases: [
      tc(1, '4\n1 2 3 4\n', '24 12 8 6', false, 'Standard positive array.'),
      tc(2, '5\n-1 1 0 -3 3\n', '0 0 9 0 0', false, 'Single zero zeroes out all other slots.'),
      tc(3, '2\n2 3\n', '3 2', false, 'Minimum length.'),
      tc(4, '4\n0 0 2 3\n', '0 0 0 0', true),
      tc(5, '3\n-1 -2 -3\n', '6 3 2', true),
      tc(6, '4\n1 1 1 1\n', '1 1 1 1', true),
      tc(7, '3\n5 -2 4\n', '-8 20 -10', true),
    ],
  }),
  defineProblem('longest-consecutive-sequence', {
    starterKind: 'array',
    statement: `Given an unsorted array of integers \`nums\`, print the length of the longest consecutive elements sequence in O(n) time.

### Input Format
- Line 1: Integer \`n\`
- Line 2: \`n\` space-separated integers (empty line if n = 0)

### Output Format
- Single integer length`,
    constraints: ['0 <= n <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    hints: ['Put all numbers into a hash set.', 'Only start counting upward from x when (x - 1) is NOT in the set.'],
    testCases: [
      tc(1, '6\n100 4 200 1 3 2\n', '4', false, 'Sequence is [1, 2, 3, 4].'),
      tc(2, '10\n0 3 7 2 5 8 4 6 0 1\n', '9', false, 'Sequence is 0..8 with duplicate 0.'),
      tc(3, '0\n\n', '0', false, 'Empty array.'),
      tc(4, '1\n9\n', '1', true),
      tc(5, '5\n-2 -1 0 1 2\n', '5', true),
      tc(6, '4\n10 30 50 70\n', '1', true),
      tc(7, '6\n1 2 0 1 2 3\n', '4', true),
    ],
  }),
];
