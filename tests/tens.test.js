// x and : by 10, 100, 1000: right answers, exact divisions, zeros inside, and every pick in turn.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest } from '../js/worksheet.js';

const LARGEST = { easy: 99, medium: 999, hard: 9999 };

for (const difficulty of ['easy', 'medium', 'hard']) {
    for (const [operations, powers] of [[['x', ':'], ['10', '100', '1000']], [['x'], ['10']], [[':'], ['100', '1000']]]) {
        test(`x and : by ${powers.join(' ')} [${operations.join('')}] ${difficulty}`, () => {
            let withZero = 0;
            let all = 0;
            for (let round = 0; round < 5; round++) {
                const outcome = generateTest({ type: 'tens', count: 30, operations, powers, difficulty });
                assert.equal(outcome.error, undefined);
                const turns = {};
                for (const p of outcome.test.problems) {
                    const [, left, op, right] = p.text.match(/^(\d+) ([x:]) (\d+)$/);
                    const [a, power] = [Number(left), Number(right)];
                    assert.ok(operations.includes(op) && powers.includes(right), p.text);
                    const other = op === 'x' ? a : p.answer;
                    assert.ok(other >= 2 && other <= LARGEST[difficulty], p.text);
                    assert.equal(p.answer, op === 'x' ? a * power : a / power, p.text);
                    assert.ok(Number.isInteger(p.answer), 'not exact: ' + p.text);
                    assert.ok(p.steps[0].endsWith('= ' + p.answer), p.steps[0]);
                    if (String(other).slice(1).includes('0')) {
                        withZero++;
                    }
                    all++;
                    turns[op + right] = (turns[op + right] || 0) + 1;
                }
                const counts = Object.values(turns);
                assert.equal(counts.length, operations.length * powers.length, JSON.stringify(turns));
                assert.ok(Math.max(...counts) - Math.min(...counts) <= 1, JSON.stringify(turns));
            }
            // Zeros inside or at the end turn up, more often on harder sheets.
            const least = { easy: 0.05, medium: 0.25, hard: 0.35 }[difficulty];
            assert.ok(withZero / all >= least, withZero + ' of ' + all + ' with a 0');
        });
    }
}

test('x and : by 10 refuse empty picks', () => {
    const base = { type: 'tens', count: 10, difficulty: 'easy' };
    assert.match(generateTest({ ...base, operations: [], powers: ['10'] }).error, /at least one operation/);
    assert.match(generateTest({ ...base, operations: ['x'], powers: [] }).error, /10, 100, 1000/);
});
