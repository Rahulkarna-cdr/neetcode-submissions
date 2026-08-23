import test from 'node:test';
import assert from 'node:assert/strict';
import { listProblems, loadSubmissions } from './helpers/load-solution.js';

/**
 * Structural checks that apply to every synced file, so a new submission is
 * covered the moment it lands even before a problem-specific suite exists.
 * The method name each problem is expected to expose:
 */
const expectedMethod = {
    'anagram-groups': 'groupAnagrams',
    'duplicate-integer': 'hasDuplicate',
    'is-anagram': 'isAnagram',
    'two-integer-sum': 'twoSum',
};

const problems = listProblems();

test('the repository contains at least one problem folder', () => {
    assert.ok(problems.length > 0);
});

for (const problem of problems) {
    test(`${problem} — every submission is loadable`, async (t) => {
        for (const submission of loadSubmissions(problem)) {
            await t.test(submission.name, () => {
                const solution = submission.create();

                assert.equal(typeof solution, 'object', 'Solution should be constructible');

                const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(solution))
                    .filter((name) => name !== 'constructor');

                assert.ok(methods.length > 0, 'Solution should expose at least one method');

                const method = expectedMethod[problem];
                if (method) {
                    assert.equal(
                        typeof solution[method],
                        'function',
                        `expected a ${method}() method`,
                    );
                }
            });
        }
    });
}
