// Number facts: GCD, LCM, prime factors and averages, checked by plain counting here.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest, isCorrect } from '../js/worksheet.js';

const LARGEST = { easy: 30, medium: 100, hard: 300 };

// The slow, obvious way: try every number.
function slowGcd(a, b) {
    for (let d = Math.min(a, b); d >= 1; d--) {
        if (a % d === 0 && b % d === 0) {
            return d;
        }
    }
    return 1;
}

function slowLcm(a, b) {
    for (let m = Math.max(a, b); ; m++) {
        if (m % a === 0 && m % b === 0) {
            return m;
        }
    }
}

function isPrime(n) {
    for (let d = 2; d * d <= n; d++) {
        if (n % d === 0) {
            return false;
        }
    }
    return n >= 2;
}

function sheet(kinds, difficulty) {
    const outcome = generateTest({ type: 'factors', count: 40, kinds, difficulty });
    assert.equal(outcome.error, undefined);
    return outcome.test;
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`GCD and LCM, ${difficulty}`, () => {
        for (let round = 0; round < 5; round++) {
            const divisors = new Set();
            for (const p of sheet(['gcd', 'lcm'], difficulty).problems) {
                const [, kind, a, b] = p.text.match(/^(GCD|LCM) \((\d+), (\d+)\)$/).map((x, i) => (i > 1 ? Number(x) : x));
                assert.ok(a !== b && a % b !== 0 && b % a !== 0, 'one divides the other: ' + p.text);
                assert.ok(a <= LARGEST[difficulty] && b <= LARGEST[difficulty], p.text);
                if (kind === 'GCD') {
                    assert.equal(p.answer, slowGcd(a, b), p.text);
                    assert.ok(p.answer >= 2, 'nothing in common: ' + p.text);
                    divisors.add(p.answer);
                } else {
                    assert.equal(p.answer, slowLcm(a, b), p.text);
                    if (difficulty !== 'easy') {
                        assert.notEqual(p.answer, a * b, 'just the product: ' + p.text);
                    }
                }
                assert.ok(p.steps.at(-1).endsWith('= ' + p.answer), p.steps.at(-1));
            }
            // Not always 2.
            assert.ok(divisors.size >= 4, [...divisors].join());
        }
    });

    test(`prime factors, ${difficulty}`, () => {
        for (let round = 0; round < 5; round++) {
            const made = sheet(['primes'], difficulty);
            assert.match(made.answerHint, /smallest first/);
            for (const p of made.problems) {
                const factors = p.answer.split(' x ').map(Number);
                assert.equal(factors.reduce((x, y) => x * y, 1), Number(p.text), p.text);
                assert.ok(factors.every(isPrime), p.answer);
                assert.deepEqual(factors, [...factors].sort((x, y) => x - y), 'not smallest first: ' + p.answer);
                assert.ok(new Set(factors).size >= 2, 'one prime only: ' + p.answer);
                assert.ok(isCorrect(p, p.answer.replaceAll(' ', '')), p.answer);
            }
        }
    });

    test(`average, ${difficulty}`, () => {
        for (let round = 0; round < 5; round++) {
            const made = sheet(['average'], difficulty);
            assert.equal(made.answerHint, '');
            for (const p of made.problems) {
                const numbers = p.text.match(/^average of \(([\d, ]+)\)$/)[1].split(', ').map(Number);
                const total = numbers.reduce((x, y) => x + y, 0);
                assert.equal(p.answer, total / numbers.length, p.text);
                assert.ok(Number.isInteger(p.answer), p.text);
                assert.equal(new Set(numbers).size, numbers.length, 'a number twice: ' + p.text);
                assert.ok(numbers.every((n) => n >= 2 && n <= LARGEST[difficulty]), p.text);
            }
        }
    });
}

test('the picked kinds take turns', () => {
    const problems = sheet(['gcd', 'lcm', 'primes', 'average'], 'medium').problems;
    const counts = { GCD: 0, LCM: 0, average: 0, primes: 0 };
    for (const p of problems) {
        const kind = p.text.split(' ')[0];
        counts[kind in counts ? kind : 'primes']++;
    }
    assert.deepEqual(counts, { GCD: 10, LCM: 10, average: 10, primes: 10 });
});
