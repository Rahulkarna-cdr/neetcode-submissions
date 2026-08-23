import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSubmissions } from './helpers/load-solution.js';

const cases = [
    { nums: [1, 2, 3, 3], expected: true, label: 'duplicate at the end' },
    { nums: [1, 2, 3, 4], expected: false, label: 'all distinct' },
    { nums: [1, 1, 1, 1], expected: true, label: 'every value repeats' },
    { nums: [1, 2, 3, 1], expected: true, label: 'duplicate far apart' },
    { nums: [], expected: false, label: 'empty array' },
    { nums: [7], expected: false, label: 'single element' },
    { nums: [0, 0], expected: true, label: 'zero repeated' },
    { nums: [-1, -2, -3, -1], expected: true, label: 'negative duplicate' },
    { nums: [-1, -2, -3, 1, 2, 3], expected: false, label: 'negatives and positives, distinct' },
    { nums: Array.from({ length: 1000 }, (_, i) => i), expected: false, label: '1000 distinct values' },
    { nums: [...Array.from({ length: 999 }, (_, i) => i), 998], expected: true, label: 'duplicate in a large array' },
];

for (const submission of loadSubmissions('duplicate-integer')) {
    test(submission.name, async (t) => {
        for (const { nums, expected, label } of cases) {
            await t.test(label, () => {
                const solution = submission.create();
                assert.equal(solution.hasDuplicate([...nums]), expected);
            });
        }

        await t.test('does not modify the input array', () => {
            const solution = submission.create();
            const nums = [3, 1, 2, 3];
            solution.hasDuplicate(nums);
            assert.deepEqual(nums, [3, 1, 2, 3]);
        });
    });
}
