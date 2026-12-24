// Adding a list of numbers: right totals, the carrying each level promises, no dull numbers.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest } from '../js/worksheet.js';
import { carriesOf } from '../js/problem-types/adding.js';

const DIGITS = { easy: [2], medium: [3], hard: [2, 3, 4] };

for (const difficulty of ['easy', 'medium', 'hard']) {
    for (const howMany of ['3', '4', '5', '6']) {
        test(`adding ${howMany} numbers, ${difficulty}`, () => {
            for (let round = 0; round < 5; round++) {
                const outcome = generateTest({ type: 'adding', count: 30, howMany, difficulty });
                assert.equal(outcome.error, undefined);
                for (const p of outcome.test.problems) {
                    const numbers = p.text.split(' + ').map(Number);
                    assert.equal(numbers.length, Number(howMany), p.text);
                    assert.equal(p.answer, numbers.reduce((sum, n) => sum + n, 0), p.text);
                    assert.equal(new Set(numbers).size, numbers.length, 'a number twice in ' + p.text);
                    for (const n of numbers) {
                        assert.ok(n % 10 !== 0, 'ends in 0: ' + p.text);
                        assert.ok(DIGITS[difficulty].includes(String(n).length), p.text);
                    }
                    const carries = carriesOf(numbers);
                    if (difficulty === 'easy') {
                        assert.ok(carries.some(Boolean), 'no carry in ' + p.text);
                    } else if (difficulty === 'medium') {
                        assert.ok(carries[0] && carries[1], 'ones or tens do not carry in ' + p.text);
                    } else {
                        assert.ok(carries.slice(0, -1).every(Boolean), 'a column without carry in ' + p.text);
                        assert.ok(new Set(numbers.map((n) => String(n).length)).size >= 2, 'all one length: ' + p.text);
                    }
                    // The running total ends at the answer.
                    assert.equal(p.steps.length, numbers.length - 1);
                    assert.ok(p.steps.at(-1).endsWith('= ' + p.answer), p.steps.at(-1));
                }
            }
        });
    }
}

test('carriesOf finds the carrying columns', () => {
    assert.deepEqual(carriesOf([48, 35]), [true, false]);
    assert.deepEqual(carriesOf([12, 34]), [false, false]);
    assert.deepEqual(carriesOf([999, 1]), [true, true, true]);
});
