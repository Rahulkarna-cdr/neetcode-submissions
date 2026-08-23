# Tests

Correctness tests for every solution in `Data Structures & Algorithms/`.

## Running

```bash
npm test          # or: node --test
```

No dependencies — this uses the test runner built into Node (18.13+; developed on Node 22).

## Layout

| File | Covers |
|---|---|
| `helpers/load-solution.js` | Loads submissions without modifying them |
| `all-submissions.test.js` | Structural checks applied to every synced file |
| `anagram-groups.test.js` | `groupAnagrams` |
| `duplicate-integer.test.js` | `hasDuplicate` |
| `is-anagram.test.js` | `isAnagram` |
| `two-integer-sum.test.js` | `twoSum` |

## How submissions are loaded

NeetCode files declare `class Solution` and never export it, so they can't be
imported. `loadSubmissions(problem)` reads each file and compiles it into a
function that returns the class, leaving the synced files untouched. Every test
case builds a fresh `Solution`, so no state leaks between submissions.

Each problem's suite runs the same set of cases against *all* submissions in
that folder, so a new `submission-N.js` is tested automatically once it syncs —
no test changes needed. `all-submissions.test.js` walks every problem folder and
checks that each file parses, declares a constructible `Solution`, and exposes
the expected method, so a brand new problem folder gets baseline coverage before
a dedicated suite exists.
