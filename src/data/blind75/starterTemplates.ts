import type { SupportedLanguage } from './types';

export function buildStarterTemplates(
  title: string,
  kind: 'array' | 'string' | 'tree' | 'graph' | 'matrix' | 'design' | 'number' | 'intervals'
): Record<SupportedLanguage, string> {
  const hint = `Solve: ${title} (${kind} stdin/stdout)`;
  return {
    cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // TODO: ${hint}
    return 0;
}`,
    c: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    // TODO: ${hint}
    return 0;
}`,
    java: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        // TODO: ${hint}
    }
}`,
    python: `import sys

def solve():
    data = sys.stdin.read().splitlines()
    if not data:
        return
    # TODO: ${hint}

if __name__ == "__main__":
    solve()
`,
  };
}
