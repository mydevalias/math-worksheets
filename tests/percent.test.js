// Percent: whole answers, the percents each level promises, fractions in simplest form.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest, isCorrect } from '../js/worksheet.js';

const FRIENDLY = [10, 20, 25, 50];
const USUAL = [5, 15, 30, 40, 60, 70, 75, 80, 90];

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function sheet(task, difficulty) {
    const outcome = generateTest({ type: 'percent', count: 30, task, difficulty });
    assert.equal(outcome.error, undefined);
    return outcome.test;
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`percent of a number, ${difficulty}`, () => {
        for (let round = 0; round < 5; round++) {
            for (const p of sheet('of', difficulty).problems) {
                const [, percent, number] = p.text.match(/^(\d+)% of (\d+)$/).map(Number);
                assert.equal(p.answer * 100, percent * number, p.text);
                assert.ok(Number.isInteger(p.answer) && p.answer >= 1, p.text);
                assert.ok(percent > 0 && percent < 100, p.text);
                assert.ok(number >= 20, 'too small a number: ' + p.text);
                if (difficulty === 'easy') {
                    assert.ok(FRIENDLY.includes(percent), p.text);
                } else if (difficulty === 'medium') {
                    assert.ok(USUAL.includes(percent), p.text);
                } else {
                    assert.ok(!FRIENDLY.includes(percent) && !USUAL.includes(percent), 'not hard: ' + p.text);
                }
            }
        }
    });

    test(`fractions and percent both ways, ${difficulty}`, () => {
        for (let round = 0; round < 5; round++) {
            for (const p of sheet('toPercent', difficulty).problems) {
                const [n, d] = p.text.split('/').map(Number);
                assert.equal(p.answer, (n * 100) / d, p.text);
                assert.ok(Number.isInteger(p.answer) && gcd(n, d) === 1 && n < d, p.text);
                assert.equal(p.answerUnit, '%');
            }
            const made = sheet('toFraction', difficulty);
            assert.match(made.answerHint, /simplest form/);
            for (const p of made.problems) {
                const percent = Number(p.text.replace('%', ''));
                const [n, d] = p.answer.split('/').map(Number);
                assert.equal(n * 100, percent * d, p.text + ' = ' + p.answer);
                assert.equal(gcd(n, d), 1, 'not simplest: ' + p.answer);
                assert.ok(isCorrect(p, p.answer), p.answer);
            }
        }
    });
}
