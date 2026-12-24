// Times tables: right answers, only the picked tables, and every fact once before repeats.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest } from '../js/worksheet.js';
import { factCount, TABLES } from '../js/problem-types/tables.js';

function sheet(settings) {
    const outcome = generateTest({ type: 'tables', count: 30, ...settings });
    assert.equal(outcome.error, undefined, JSON.stringify(settings));
    return outcome.test.problems;
}

// The fact a problem asks, e.g. "7 x 8" or "56 : 7" -> { table candidates, factor, answer }.
function readProblem(text) {
    const times = text.match(/^(\d+) x (\d+)$/);
    if (times) {
        return { kind: 'x', a: Number(times[1]), b: Number(times[2]), value: Number(times[1]) * Number(times[2]) };
    }
    const divide = text.match(/^(\d+) : (\d+)$/);
    if (divide) {
        return { kind: ':', a: Number(divide[1]), b: Number(divide[2]), value: Number(divide[1]) / Number(divide[2]) };
    }
    const groups = text.split(' ');
    assert.ok(groups.every((group) => /^●+$/.test(group)), 'not a sum, a division or dots: ' + text);
    assert.ok(groups.every((group) => group.length === groups[0].length), 'unequal groups: ' + text);
    return { kind: 'dots', a: groups.length, b: groups[0].length, value: groups.length * groups[0].length };
}

const CASES = [
    { tables: ['7'], operations: ['x'] },
    { tables: ['7', '8'], operations: ['x', ':'] },
    { tables: ['2', '5', '10'], operations: [':'] },
    { tables: TABLES, operations: ['x', ':'] },
    { tables: ['3', '4'], operations: ['x'], show: 'dots' },
    { tables: ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], operations: ['x', ':'], show: 'dots' },
];

for (const settings of CASES) {
    test(`times tables ${settings.tables.join(' ')} ${settings.operations.join('')} ${settings.show || ''}`, () => {
        const picked = settings.tables.map(Number);
        for (let round = 0; round < 5; round++) {
            for (const p of sheet(settings)) {
                const { kind, a, b, value } = readProblem(p.text);
                assert.equal(p.answer, value, p.text);
                assert.ok(Number.isInteger(value), p.text);
                if (kind === ':') {
                    assert.ok(picked.includes(b), 'divisor not a picked table: ' + p.text);
                    assert.ok(value >= 2 && value <= 10, p.text);
                    assert.ok(settings.operations.includes(':'), p.text);
                } else {
                    assert.ok(picked.includes(a) || picked.includes(b), 'no picked table in ' + p.text);
                    assert.ok(a >= 2 && b >= 2, 'x 1 in ' + p.text);
                    assert.ok(Math.min(a, b) <= 10, p.text);
                    assert.ok(settings.operations.includes('x'), p.text);
                    assert.equal(kind === 'dots', settings.show === 'dots', p.text);
                }
                if (kind === 'dots') {
                    // a groups of b: the group is the table, at most 5 groups.
                    assert.ok(a <= 5 && b <= 10 && picked.includes(b), p.text);
                }
                assert.ok(p.steps.length >= 1, p.text);
            }
        }
    });
}

// The fact behind a problem, the same for 7 x 8 and 8 x 7.
function factOf(text) {
    const { kind, a, b } = readProblem(text);
    return kind === ':' ? text : kind + Math.min(a, b) + '-' + Math.max(a, b);
}

test('every fact comes once before any fact comes again', () => {
    for (const settings of [{ tables: ['7'], operations: ['x', ':'] }, { tables: ['6', '7', '8'], operations: ['x'] }]) {
        const all = factCount(settings);
        const problems = sheet({ ...settings, count: all });
        assert.equal(new Set(problems.map((p) => factOf(p.text))).size, all, JSON.stringify(settings));
    }
    // 7 x 8 and 8 x 7 are one fact: the 7 and 8 tables share it.
    assert.equal(factCount({ tables: ['7', '8'], operations: ['x'] }), 9 + 9 - 1);
});

test('x and : come about equally often, also with dots', () => {
    for (const show of ['numbers', 'dots']) {
        // 3, 4 and 7 have 11 different dot pictures, so 20 problems need no repeats.
        const problems = sheet({ tables: ['3', '4', '7'], operations: ['x', ':'], show, count: 20 });
        const divisions = problems.filter((p) => p.text.includes(' : ')).length;
        assert.equal(divisions, 10, show);
    }
});

test('the counting-up hint ends at the answer', () => {
    for (const p of sheet({ tables: ['6', '9'], operations: ['x'] })) {
        const multiples = p.steps[0].split(', ').map(Number);
        assert.equal(multiples.at(-1), p.answer, p.text);
        assert.equal(multiples[1] - multiples[0], multiples[0], p.text);
    }
});

test('times tables refuse what cannot work', () => {
    const refuse = (settings, message) => assert.match(generateTest({ type: 'tables', count: 10, ...settings }).error, message);
    refuse({ tables: [], operations: ['x'] }, /at least one table/);
    refuse({ tables: ['7'], operations: [] }, /at least one operation/);
    refuse({ tables: ['11', '12'], operations: ['x'], show: 'dots' }, /Dots go up to the 10 table/);
});
