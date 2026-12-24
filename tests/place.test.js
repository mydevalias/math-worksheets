// Place value: one right answer, the places asked about take turns, expanded form adds up.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest, isCorrect } from '../js/worksheet.js';

const LENGTHS = { easy: [3], medium: [4], hard: [5, 6] };

function sheet(settings) {
    const outcome = generateTest({ type: 'place', count: 30, ...settings });
    assert.equal(outcome.error, undefined, JSON.stringify(settings));
    return outcome.test;
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`value of a digit, ${difficulty}`, () => {
        for (let round = 0; round < 5; round++) {
            const places = new Set();
            for (const p of sheet({ task: 'value', difficulty }).problems) {
                const [, digit, number] = p.text.match(/^value of (\d) in (\d+)$/);
                assert.ok(LENGTHS[difficulty].includes(number.length), p.text);
                assert.notEqual(digit, '0', p.text);
                assert.equal(new Set(number).size, number.length, 'a digit twice in ' + p.text);
                const place = number.length - 1 - number.indexOf(digit);
                assert.equal(p.answer, Number(digit) * 10 ** place, p.text);
                places.add(place);
            }
            // Every place is asked about, not only the ones.
            assert.ok(places.size >= Math.min(...LENGTHS[difficulty]), [...places].join());
        }
    });

    test(`expanded form, ${difficulty}`, () => {
        let withZero = 0;
        for (let round = 0; round < 5; round++) {
            const made = sheet({ task: 'expanded', difficulty });
            assert.match(made.answerHint, /largest first/);
            for (const p of made.problems) {
                const parts = p.answer.split(' + ').map(Number);
                assert.equal(parts.reduce((sum, n) => sum + n, 0), Number(p.text), p.text);
                assert.ok(LENGTHS[difficulty].includes(p.text.length), p.text);
                // Each part is one digit and zeros, largest first, and no + 0.
                for (let i = 0; i < parts.length; i++) {
                    assert.match(String(parts[i]), /^[1-9]0*$/, p.answer);
                    if (i > 0) {
                        assert.ok(parts[i] < parts[i - 1], p.answer);
                    }
                }
                if (p.text.slice(1).includes('0')) {
                    withZero++;
                }
                assert.ok(isCorrect(p, p.answer.replaceAll(' ', '')), p.answer);
            }
        }
        if (difficulty === 'easy') {
            assert.equal(withZero, 0);
        } else {
            assert.ok(withZero >= 20, withZero + ' of 150 with a 0');
        }
    });
}
