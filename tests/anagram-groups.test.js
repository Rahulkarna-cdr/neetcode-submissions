import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSubmissions } from './helpers/load-solution.js';

/**
 * The problem accepts the groups — and the strings inside them — in any order,
 * so both levels are sorted before comparing.
 */
function normalize(groups) {
    return groups.map((group) => [...group].sort()).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}

const cases = [
    {
        label: 'mixed groups',
        strs: ['act', 'pots', 'tops', 'cat', 'stop', 'hat'],
        expected: [['act', 'cat'], ['pots', 'tops', 'stop'], ['hat']],
    },
    { label: 'single string', strs: ['x'], expected: [['x']] },
    { label: 'empty input', strs: [], expected: [] },
    { label: 'empty string only', strs: [''], expected: [['']] },
    { label: 'two empty strings group together', strs: ['', ''], expected: [['', '']] },
    { label: 'no two strings are anagrams', strs: ['a', 'b', 'c'], expected: [['a'], ['b'], ['c']] },
    { label: 'identical strings group together', strs: ['ab', 'ab', 'ab'], expected: [['ab', 'ab', 'ab']] },
    {
        label: 'same letters, different counts stay apart',
        strs: ['aab', 'abb', 'aab'],
        expected: [['aab', 'aab'], ['abb']],
    },
    {
        label: 'different lengths stay apart',
        strs: ['a', 'aa', 'aaa'],
        expected: [['a'], ['aa'], ['aaa']],
    },
];

for (const submission of loadSubmissions('anagram-groups')) {
    test(submission.name, async (t) => {
        for (const { label, strs, expected } of cases) {
            await t.test(label, () => {
                const solution = submission.create();
                const actual = solution.groupAnagrams([...strs]);

                assert.ok(Array.isArray(actual), 'expected an array of groups');
                assert.deepEqual(normalize(actual), normalize(expected));
            });
        }

        await t.test('every input string appears exactly once across the groups', () => {
            const solution = submission.create();
            const strs = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'];
            const flattened = solution.groupAnagrams([...strs]).flat().sort();

            assert.deepEqual(flattened, [...strs].sort());
        });

        await t.test('does not modify the input array', () => {
            const solution = submission.create();
            const strs = ['act', 'cat', 'hat'];
            solution.groupAnagrams(strs);
            assert.deepEqual(strs, ['act', 'cat', 'hat']);
        });
    });
}
