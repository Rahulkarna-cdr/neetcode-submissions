import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../..', import.meta.url));
const solutionsRoot = join(repoRoot, 'Data Structures & Algorithms');

/**
 * NeetCode submissions are plain scripts that declare `class Solution` without
 * exporting it, so they cannot be imported. Each file is compiled into a
 * function body instead, which keeps the synced files untouched and gives every
 * test a fresh Solution with no state shared between submissions.
 *
 * @param {string} problem  problem folder name, e.g. 'two-integer-sum'
 * @returns {{name: string, create: () => object}[]} one entry per submission file
 */
export function loadSubmissions(problem) {
    const dir = join(solutionsRoot, problem);
    const files = readdirSync(dir)
        .filter((file) => file.endsWith('.js'))
        .sort();

    if (files.length === 0) {
        throw new Error(`No submissions found for problem "${problem}"`);
    }

    return files.map((file) => {
        const path = join(dir, file);
        const source = readFileSync(path, 'utf8');
        // eslint-disable-next-line no-new-func
        const compile = new Function(`${source}\nreturn Solution;\n//# sourceURL=${path}`);

        return {
            name: `${problem}/${file}`,
            create() {
                const Solution = compile();

                if (typeof Solution !== 'function') {
                    throw new Error(`${path} does not declare a Solution class`);
                }

                return new Solution();
            },
        };
    });
}

/** Every problem folder that currently holds submissions. */
export function listProblems() {
    return readdirSync(solutionsRoot, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .sort();
}
