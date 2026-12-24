// Simplifying, adding and subtracting fractions (fraction of a number is in problems.test.js).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest, isCorrect } from '../js/worksheet.js';

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function readFraction(text) {
    const [n, d] = text.split('/').map(Number);
    assert.ok(Number.isInteger(n) && Number.isInteger(d) && d > 0, text);
    return [n, d];
}

function isSimplest([n, d]) {
    return gcd(n, d) === 1;
}

function sheet(settings) {
    const outcome = generateTest({ type: 'fractions', count: 30, ...settings });
    assert.equal(outcome.error, undefined, JSON.stringify(settings));
    assert.match(outcome.test.answerHint, /simplest form/);
    return outcome.test.problems;
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`simplify fractions, ${difficulty}`, () => {
        for (let round = 0; round < 5; round++) {
            for (const p of sheet({ task: 'simplify', difficulty })) {
                const given = readFraction(p.text);
                const answer = readFraction(p.answer);
                assert.ok(!isSimplest(given), 'already simplest: ' + p.text);
                assert.ok(isSimplest(answer), p.answer);
                assert.equal(given[0] * answer[1], given[1] * answer[0], p.text + ' is not ' + p.answer);
                assert.ok(answer[0] < answer[1] && answer[1] >= 2, 'a whole number or more: ' + p.answer);
                assert.ok(isCorrect(p, p.answer), p.answer);
            }
        }
    });

    test(`add and subtract fractions, ${difficulty}`, () => {
        for (let round = 0; round < 5; round++) {
            const signs = { '+': 0, '-': 0 };
            for (const p of sheet({ task: 'add', signs: ['+', '-'], difficulty })) {
                const [, left, sign, right] = p.text.match(/^(\d+\/\d+) ([+-]) (\d+\/\d+)$/);
                const [a, b] = [readFraction(left), readFraction(right)];
                const answer = readFraction(p.answer);
                signs[sign]++;
                for (const fraction of [a, b, answer]) {
                    assert.ok(isSimplest(fraction), 'not simplest: ' + p.text + ' = ' + p.answer);
                    assert.ok(fraction[0] >= 1 && fraction[0] < fraction[1], 'not between 0 and 1: ' + p.text + ' = ' + p.answer);
                }
                // a/b + c/d = (ad + cb) / bd, compared crosswise.
                const top = sign === '+' ? a[0] * b[1] + b[0] * a[1] : a[0] * b[1] - b[0] * a[1];
                assert.equal(top * answer[1], a[1] * b[1] * answer[0], p.text + ' is not ' + p.answer);
                if (difficulty === 'easy') {
                    assert.equal(a[1], b[1], 'easy has one denominator: ' + p.text);
                    assert.equal(answer[1], a[1], 'easy needs no simplifying: ' + p.text);
                } else if (difficulty === 'medium') {
                    assert.notEqual(a[1], b[1], p.text);
                    assert.ok(a[1] % b[1] === 0 || b[1] % a[1] === 0, 'medium: one a multiple of the other: ' + p.text);
                } else {
                    assert.ok(a[1] % b[1] !== 0 && b[1] % a[1] !== 0, 'hard: neither a multiple: ' + p.text);
                }
                assert.ok(p.steps.at(-1).endsWith('= ' + p.answer), p.steps.at(-1));
            }
            assert.ok(Math.abs(signs['+'] - signs['-']) <= 1, JSON.stringify(signs));
        }
    });
}

test('only + or only - can be picked, and old sheets are still a fraction of a number', () => {
    for (const sign of ['+', '-']) {
        assert.ok(sheet({ task: 'add', signs: [sign], difficulty: 'medium' }).every((p) => p.text.includes(' ' + sign + ' ')));
    }
    assert.match(generateTest({ type: 'fractions', count: 5, task: 'add', signs: [], difficulty: 'easy' }).error, /at least one operation/);
    const old = generateTest({ type: 'fractions', count: 5, difficulty: 'easy' }).test;
    assert.ok(old.problems.every((p) => / of /.test(p.text)));
    assert.match(old.title, /^Fraction of a number/);
});
