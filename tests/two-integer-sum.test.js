import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSubmissions } from './helpers/load-solution.js';

/**
 * Each case has exactly one valid pair, but the returned indices are still
 * checked against the input so a solution is judged on the pair it points at
 * rather than on any particular output convention.
 */
function assertValidPair(actual, nums, target, expected) {
    assert.ok(Array.isArray(actual), 'expected an array of two indices');
    assert.equal(actual.length, 2, 'expected exactly two indices');

    const [i, j] = actual;
    assert.ok(Number.isInteger(i) && Number.isInteger(j), 'indices must be integers');
    assert.ok(i >= 0 && i < nums.length, `index ${i} out of range`);
    assert.ok(j >= 0 && j < nums.length, `index ${j} out of range`);
    assert.notEqual(i, j, 'the same element may not be used twice');
    assert.equal(nums[i] + nums[j], target, `nums[${i}] + nums[${j}] should equal ${target}`);
    assert.ok(i < j, 'indices should be returned in ascending order');
    assert.deepEqual(actual, expected);
}

const cases = [
    { label: 'answer at the front', nums: [3, 4, 5, 6], target: 7, expected: [0, 1] },
    { label: 'answer spans the array', nums: [4, 5, 6], target: 10, expected: [0, 2] },
    { label: 'two equal values', nums: [5, 5], target: 10, expected: [0, 1] },
    { label: 'classic example', nums: [2, 7, 11, 15], target: 9, expected: [0, 1] },
    { label: 'answer at the end', nums: [1, 2, 3, 4, 5], target: 9, expected: [3, 4] },
    { label: 'negative numbers', nums: [-3, 4, 3, 90], target: 0, expected: [0, 2] },
    { label: 'target is negative', nums: [-1, -2, -3, -4, 8], target: -7, expected: [2, 3] },
    { label: 'zeros', nums: [0, 4, 3, 0], target: 0, expected: [0, 3] },
    { label: 'duplicates that are not the answer', nums: [3, 3, 4, 5], target: 9, expected: [2, 3] },
    {
        label: 'long array with the answer at the end',
        nums: [...Array.from({ length: 500 }, (_, i) => i + 1), 10_000],
        target: 10_500,
        expected: [499, 500],
    },
];

for (const submission of loadSubmissions('two-integer-sum')) {
    test(submission.name, async (t) => {
        for (const { label, nums, target, expected } of cases) {
            await t.test(label, () => {
                const solution = submission.create();
                assertValidPair(solution.twoSum([...nums], target), nums, target, expected);
            });
        }

        await t.test('does not modify the input array', () => {
            const solution = submission.create();
            const nums = [3, 4, 5, 6];
            solution.twoSum(nums, 7);
            assert.deepEqual(nums, [3, 4, 5, 6]);
        });
    });
}
