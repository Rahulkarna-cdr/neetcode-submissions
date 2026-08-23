import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSubmissions } from './helpers/load-solution.js';

const cases = [
    { s: 'racecar', t: 'carrace', expected: true, label: 'same letters reordered' },
    { s: 'jar', t: 'jam', expected: false, label: 'one letter differs' },
    { s: 'anagram', t: 'nagaram', expected: true, label: 'classic anagram' },
    { s: 'rat', t: 'car', expected: false, label: 'no letters in common' },
    { s: '', t: '', expected: true, label: 'two empty strings' },
    { s: 'a', t: '', expected: false, label: 'different lengths' },
    { s: 'ab', t: 'abc', expected: false, label: 't is longer' },
    { s: 'aab', t: 'abb', expected: false, label: 'same letters, different counts' },
    { s: 'aacc', t: 'ccac', expected: false, label: 'counts differ on a repeated letter' },
    { s: 'aabbcc', t: 'ccbbaa', expected: true, label: 'repeated letters, equal counts' },
    { s: 'a'.repeat(500) + 'b', t: 'b' + 'a'.repeat(500), expected: true, label: 'long input' },
];

for (const submission of loadSubmissions('is-anagram')) {
    test(submission.name, async (t) => {
        for (const { s, t: other, expected, label } of cases) {
            await t.test(label, () => {
                const solution = submission.create();
                assert.equal(solution.isAnagram(s, other), expected);
            });
        }

        await t.test('is symmetric in its arguments', () => {
            for (const { s, t: other, expected } of cases) {
                const solution = submission.create();
                assert.equal(solution.isAnagram(other, s), expected, `isAnagram("${other}", "${s}")`);
            }
        });
    });
}
