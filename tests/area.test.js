// Perimeter and area: right answers and units, real rectangles, whole missing sides.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest } from '../js/worksheet.js';

const LARGEST = { easy: 10, medium: 20, hard: 50 };

function check(p, difficulty) {
    let match = p.text.match(/^(area|perimeter) of a square, side (\d+) (cm|m)$/);
    if (match) {
        const [, ask, side, unit] = match;
        const s = Number(side);
        assert.ok(s <= LARGEST[difficulty], p.text);
        assert.equal(p.answer, ask === 'area' ? s * s : 4 * s, p.text);
        assert.equal(p.answerUnit, ask === 'area' ? unit + '²' : unit);
        return ask;
    }
    match = p.text.match(/^(area|perimeter) of a rectangle (\d+) (cm|m) x (\d+) (cm|m)$/);
    if (match) {
        const [, ask, a, unit, b, unitB] = match;
        const [x, y] = [Number(a), Number(b)];
        assert.equal(unit, unitB, p.text);
        assert.notEqual(x, y, 'a square called a rectangle: ' + p.text);
        assert.ok(x <= LARGEST[difficulty] && y <= LARGEST[difficulty], p.text);
        assert.equal(p.answer, ask === 'area' ? x * y : 2 * (x + y), p.text);
        assert.equal(p.answerUnit, ask === 'area' ? unit + '²' : unit);
        return ask;
    }
    match = p.text.match(/^other side of a rectangle, (area|perimeter) (\d+) (cm²|m²|cm|m), side (\d+) (cm|m)$/);
    assert.ok(match, 'unknown problem: ' + p.text);
    const [, given, amount, unit, side, sideUnit] = match;
    const [total, a] = [Number(amount), Number(side)];
    assert.equal(unit.replace('²', ''), sideUnit, p.text);
    assert.equal(unit.endsWith('²'), given === 'area', p.text);
    const other = given === 'area' ? total / a : total / 2 - a;
    assert.equal(p.answer, other, p.text);
    assert.ok(Number.isInteger(other) && other >= 2 && other !== a, p.text);
    assert.equal(p.answerUnit, sideUnit);
    return 'side';
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`perimeter and area, ${difficulty}`, () => {
        for (let round = 0; round < 5; round++) {
            const outcome = generateTest({ type: 'area', count: 30, asks: ['perimeter', 'area', 'side'], difficulty });
            assert.equal(outcome.error, undefined);
            const asked = { perimeter: 0, area: 0, side: 0 };
            for (const p of outcome.test.problems) {
                asked[check(p, difficulty)]++;
                assert.ok(p.steps[0].includes(String(p.answer)), p.steps[0]);
            }
            // Each picked kind about equally often.
            assert.ok(Math.min(...Object.values(asked)) >= 7, JSON.stringify(asked));
        }
    });
}

test('only what was picked is asked', () => {
    for (const ask of ['perimeter', 'area', 'side']) {
        const { test: sheet } = generateTest({ type: 'area', count: 20, asks: [ask], difficulty: 'medium' });
        assert.ok(sheet.problems.every((p) => check(p, 'medium') === ask), ask);
    }
    assert.match(generateTest({ type: 'area', count: 5, asks: [], difficulty: 'easy' }).error, /at least one thing/);
});
