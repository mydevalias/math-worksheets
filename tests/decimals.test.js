// Decimals: exact answers, the decimal places each level promises, point or comma as asked.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest, isCorrect, shownAnswer } from '../js/worksheet.js';

// "3,5" or "3.5" -> { units: 35, places: 1 }
function readDecimal(text) {
    assert.match(text, /^\d+([.,]\d+)?$/, text);
    const [whole, fraction = ''] = text.split(/[.,]/);
    assert.ok(fraction === '' || !fraction.endsWith('0'), 'a 0 at the end of ' + text);
    return { units: Number(whole + fraction), places: fraction.length };
}

// The value of a op b as a fraction units / 10^places, worked out with whole numbers.
function exactly(a, op, b) {
    const places = Math.max(a.places, b.places);
    const [x, y] = [a.units * 10 ** (places - a.places), b.units * 10 ** (places - b.places)];
    if (op === '+') {
        return { top: x + y, bottom: 10 ** places };
    }
    if (op === '-') {
        return { top: x - y, bottom: 10 ** places };
    }
    if (op === 'x') {
        return { top: a.units * b.units, bottom: 10 ** (a.places + b.places) };
    }
    return { top: x, bottom: y };
}

function sheet(settings) {
    const outcome = generateTest({ type: 'decimals', count: 30, ...settings });
    assert.equal(outcome.error, undefined, JSON.stringify(settings));
    return outcome.test.problems;
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`decimals ${difficulty}`, () => {
        for (let round = 0; round < 5; round++) {
            const turns = {};
            for (const p of sheet({ operations: ['+', '-', 'x', ':'], difficulty, language: 'en' })) {
                const [, left, op, right] = p.text.match(/^([\d.]+) ([+\-x:]) ([\d.]+)$/);
                const [a, b] = [readDecimal(left), readDecimal(right)];
                const { top, bottom } = exactly(a, op, b);
                assert.ok(top > 0, 'not above 0: ' + p.text);
                assert.ok(Math.abs(p.answer * bottom - top) < 1e-6, p.text + ' = ' + p.answer);
                const answer = readDecimal(shownAnswer(p));
                assert.ok(Math.abs(answer.units / 10 ** answer.places - p.answer) < 1e-9, shownAnswer(p));
                // No x 1, : 1 or + 0, and something decimal in every problem.
                assert.ok(a.units > 0 && b.units > 0 && !(b.places === 0 && b.units === 1), p.text);
                assert.ok(a.places + b.places > 0 || op === ':', 'no decimals in ' + p.text);
                turns[op] = (turns[op] || 0) + 1;
                if (op === '+' || op === '-') {
                    const wanted = { easy: [1, 1], medium: [2, 2], hard: [1, 2] }[difficulty];
                    assert.deepEqual([a.places, b.places].sort(), wanted, 'decimal places in ' + p.text);
                }
                if (op === 'x' && difficulty !== 'hard') {
                    assert.equal(b.places, 0, 'times a whole number on ' + difficulty + ': ' + p.text);
                }
                if (op === 'x' && difficulty === 'hard') {
                    assert.ok(a.places === 1 && b.places === 1, p.text);
                }
                if (op === ':') {
                    assert.equal(b.places, difficulty === 'hard' ? 1 : 0, 'divisor in ' + p.text);
                }
            }
            assert.deepEqual(Object.values(turns).sort(), [7, 7, 8, 8], JSON.stringify(turns));
        }
    });
}

test('decimals are written with a comma in Spanish, Romanian and German, or as picked', () => {
    const cases = [['en', 'auto', '.'], ['zh', 'auto', '.'], ['hi', 'auto', '.'], ['es', 'auto', ','], ['ro', 'auto', ','],
        ['de', 'auto', ','], ['de', 'point', '.'], ['en', 'comma', ',']];
    for (const [language, separator, mark] of cases) {
        const other = mark === '.' ? ',' : '.';
        for (const p of sheet({ operations: ['+', 'x'], difficulty: 'medium', language, separator })) {
            assert.ok(p.text.includes(mark) && !p.text.includes(other), language + ' ' + separator + ': ' + p.text);
            assert.ok(!shownAnswer(p).includes(other), shownAnswer(p));
            assert.ok(p.steps.every((line) => !/\d\.\d/.test(line) || mark === '.'), p.steps.join());
            // Either way of typing counts.
            assert.ok(isCorrect(p, shownAnswer(p).replace(',', '.')) && isCorrect(p, shownAnswer(p).replace('.', ',')), shownAnswer(p));
        }
    }
});

test('the trap of decimal times decimal is in the working', () => {
    for (const p of sheet({ operations: ['x'], difficulty: 'hard', language: 'en' })) {
        assert.match(p.steps[0], /^[\d.]+ x [\d.]+: \d+ x \d+ = \d+ → [\d.]+$/, p.steps[0]);
    }
});
