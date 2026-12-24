// Negative numbers: right answers, always something negative, brackets after a sign.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest, isCorrect } from '../js/worksheet.js';
import { findType } from '../js/problem-types/index.js';

const LIMITS = { easy: [20, 10], medium: [100, 12], hard: [1000, 25] };

// "5 - (-3)" -> [5, '-', -3]; a negative after the sign must be in brackets.
function read(text) {
    const match = text.match(/^(-?\d+) ([+\-x:]) (\d+|\(-\d+\))$/);
    assert.ok(match, 'not written as expected: ' + text);
    return [Number(match[1]), match[2], Number(match[3].replace(/[()]/g, ''))];
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`negative numbers, ${difficulty}`, () => {
        const [largest, factor] = LIMITS[difficulty];
        for (let round = 0; round < 5; round++) {
            const outcome = generateTest({ type: 'negatives', count: 32, operations: ['+', '-', 'x', ':'], difficulty });
            assert.equal(outcome.error, undefined);
            const turns = {};
            for (const p of outcome.test.problems) {
                const [a, op, b] = read(p.text);
                const value = { '+': a + b, '-': a - b, 'x': a * b, ':': a / b }[op];
                assert.equal(p.answer, value, p.text);
                assert.ok(Number.isInteger(value) && value !== 0, p.text);
                assert.ok(a < 0 || b < 0 || value < 0, 'nothing negative in ' + p.text);
                assert.ok(a !== 0 && b !== 0, p.text);
                if (op === 'x' || op === ':') {
                    assert.ok(Math.abs(b) >= 2 && (op === ':' || Math.abs(a) >= 2), 'x 1 or : 1 in ' + p.text);
                    const factors = op === 'x' ? [a, b] : [b, value];
                    assert.ok(factors.every((n) => Math.abs(n) <= factor), p.text);
                } else {
                    assert.ok(Math.abs(a) <= largest && Math.abs(b) <= largest, p.text);
                }
                assert.ok(p.steps[0].endsWith(String(value)), p.steps[0]);
                turns[op] = (turns[op] || 0) + 1;
            }
            assert.deepEqual(Object.values(turns), [8, 8, 8, 8], JSON.stringify(turns));
        }
    });
}

test('negative answers can be typed with either minus, and the type asks for a minus key', () => {
    const p = { answer: -5 };
    assert.ok(isCorrect(p, '-5') && isCorrect(p, '−5') && isCorrect(p, ' - 5'));
    assert.ok(!isCorrect(p, '5'));
    assert.equal(findType('negatives').signedAnswers, true);
});
