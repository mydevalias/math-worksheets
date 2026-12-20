import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest, buildText } from '../js/worksheet.js';
import { findType } from '../js/problem-types/index.js';

// Works the expression out independently of the generator: brackets become
// parentheses, x and : become * and /. Throws if any step is not a natural number,
// unless `anyNumber` (then it is plain arithmetic).
function evaluate(text, anyNumber = false) {
    const tokens = text.replace(/[[{]/g, '(').replace(/[\]}]/g, ')').match(/\d+|[()+\-x:²³√]/g);
    let position = 0;

    function checked(n) {
        if (!anyNumber) {
            assert.ok(Number.isInteger(n) && n >= 0, 'step is not a natural number in ' + text);
        }
        return n;
    }
    function factor() {
        const token = tokens[position++];
        let value;
        if (token === '√') {
            value = checked(Math.sqrt(factor()));
        } else if (token === '(') {
            value = sum();
            assert.equal(tokens[position++], ')');
        } else {
            value = Number(token);
        }
        while (tokens[position] === '²' || tokens[position] === '³') {
            value = value ** (tokens[position++] === '²' ? 2 : 3);
        }
        return value;
    }
    function product() {
        let value = factor();
        while (tokens[position] === 'x' || tokens[position] === ':') {
            const operator = tokens[position++];
            const right = factor();
            value = checked(operator === 'x' ? value * right : value / right);
        }
        return value;
    }
    function sum() {
        let value = product();
        while (tokens[position] === '+' || tokens[position] === '-') {
            const operator = tokens[position++];
            const right = product();
            value = checked(operator === '+' ? value + right : value - right);
        }
        return value;
    }
    const result = sum();
    assert.equal(position, tokens.length, 'leftover tokens in ' + text);
    return result;
}

const ALL_OPS = ['+', '-', 'x', ':'];
const OP_SETS = [ALL_OPS, ['+', '-'], ['x', ':'], [':'], ['-'], ['+', 'x']];

for (const difficulty of ['easy', 'medium', 'hard']) {
    for (const brackets of ['0', '1', '2', '3']) {
        for (const operations of OP_SETS) {
            const name = `expressions ${difficulty}, brackets ${brackets}, ops ${operations.join('')}`;
            if (operations.length === 1 && operations[0] === ':' && Number(brackets) > 1) {
                continue;
            }
            test(name, () => {
                const settings = { type: 'expressions', count: 40, operations, brackets, difficulty };
                const outcome = generateTest(settings);
                assert.equal(outcome.error, undefined);
                assert.equal(outcome.test.problems.length, 40);
                for (const p of outcome.test.problems) {
                    assert.equal(evaluate(p.text), p.answer, p.text);
                    const used = p.text.match(/[+\-x:]/g);
                    for (const operator of used) {
                        assert.ok(operations.includes(operator), 'unexpected ' + operator + ' in ' + p.text);
                    }
                    const depth = Number(brackets);
                    assert.equal(p.text.includes('('), depth >= 1, p.text);
                    assert.equal(p.text.includes('['), depth >= 2, p.text);
                    assert.equal(p.text.includes('{'), depth >= 3, p.text);
                }
            });
        }
    }
}

for (const operation of ['add', 'sub', 'mul', 'div']) {
    for (const difficulty of ['easy', 'medium', 'hard']) {
        test(`simple ${operation} ${difficulty}`, () => {
            const settings = { type: 'simple', count: 30, operation, digitsLeft: 3, digitsRight: 2, difficulty };
            const outcome = generateTest(settings);
            assert.equal(outcome.error, undefined);
            for (const p of outcome.test.problems) {
                assert.equal(evaluate(p.text), p.answer, p.text);
            }
        });
    }
}

test('expressions need at least one operation', () => {
    const outcome = generateTest({ type: 'expressions', count: 5, operations: [], brackets: '1', difficulty: 'easy' });
    assert.equal(outcome.error, 'Pick at least one operation.');
});

test('division alone is refused with [ ] or { }', () => {
    const outcome = generateTest({ type: 'expressions', count: 5, operations: [':'], brackets: '2', difficulty: 'easy' });
    assert.match(outcome.error, /Division on its own/);
});

test('text file fits an A4 page across, and on one page when it can', () => {
    for (const brackets of ['0', '1', '3']) {
        for (const count of [10, 28, 60]) {
            const { test: worksheet } = generateTest({ type: 'expressions', count, operations: ALL_OPS, brackets, difficulty: 'hard' });
            const lines = buildText(worksheet, false).split('\n');
            for (const line of lines) {
                assert.ok(line.length <= 80, 'too wide: ' + line);
            }
            if (count <= 28) {
                assert.ok(lines.length <= 60, count + ' problems took ' + lines.length + ' lines');
            }
        }
    }
});

test('text file has every problem and answer', () => {
    const { test: worksheet } = generateTest({ type: 'expressions', count: 12, operations: ALL_OPS, brackets: '3', difficulty: 'medium' });
    const text = buildText(worksheet, true);
    for (const p of worksheet.problems) {
        assert.ok(text.includes(p.text + ' = ' + p.answer), p.text);
    }
});

// --- squares, cubes and square roots, and equations ---

const EXTRA_OP_SETS = [[...ALL_OPS, '^', '√'], ['+', '-', '^'], ['x', ':', '√'], ['+', '√']];

// The operations a problem shows: x² and x³ count as ^.
function operationsUsed(text) {
    const used = new Set();
    for (const symbol of text.match(/[+\-x:²³√]/g) || []) {
        used.add(symbol === '²' || symbol === '³' ? '^' : symbol);
    }
    return used;
}

function assertOnlyChosen(text, operations) {
    for (const operation of operationsUsed(text)) {
        assert.ok(operations.includes(operation), 'unexpected ' + operation + ' in ' + text);
    }
}

function usesAnExtra(text, operations) {
    const used = operationsUsed(text);
    return (operations.includes('^') && used.has('^')) || (operations.includes('√') && used.has('√'));
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    for (const brackets of ['0', '1', '3']) {
        for (const operations of EXTRA_OP_SETS) {
            test(`expressions ${difficulty}, brackets ${brackets}, ops ${operations.join('')}`, () => {
                const outcome = generateTest({ type: 'expressions', count: 40, operations, brackets, difficulty });
                assert.equal(outcome.error, undefined);
                for (const p of outcome.test.problems) {
                    assert.equal(evaluate(p.text), p.answer, p.text);
                    assertOnlyChosen(p.text, operations);
                    assert.ok(usesAnExtra(p.text, operations), 'no square, cube or root in ' + p.text);
                }
            });
        }
    }
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    for (const brackets of ['0', '1', '2', '3']) {
        for (const operations of [ALL_OPS, ['+', '-'], ['x', ':'], ['-'], ...EXTRA_OP_SETS]) {
            // Only additions and roots three brackets deep are too long for one line of the text file.
            if (difficulty === 'hard' && brackets === '3' && operations.join('') === '+√') {
                continue;
            }
            test(`equations ${difficulty}, brackets ${brackets}, ops ${operations.join('')}`, () => {
                const outcome = generateTest({ type: 'equations', count: 40, operations, brackets, difficulty });
                assert.equal(outcome.error, undefined);
                assert.equal(outcome.test.problems.length, 40);
                for (const p of outcome.test.problems) {
                    assert.equal(p.unknown, 'a');
                    const [left, right] = p.text.split(' = ');
                    assert.equal(left.split('a').length, 2, 'one unknown in ' + p.text);
                    assert.doesNotMatch(left, /√a|a[²³]/, p.text);
                    assert.equal(evaluate(left.replace('a', String(p.answer))), Number(right), p.text);
                    assert.ok(Number.isInteger(p.answer) && p.answer >= 1, p.text);
                    for (let other = 0; other <= 2 * p.answer + 50; other++) {
                        if (other !== p.answer) {
                            const value = evaluate(left.replace('a', String(other)), true);
                            assert.ok(Math.abs(value - Number(right)) > 1e-9, p.text + ' also holds for a = ' + other);
                        }
                    }
                    assertOnlyChosen(left.replace('a', '1'), operations);
                    const depth = Number(brackets);
                    assert.equal(p.text.includes('('), depth >= 1, p.text);
                    assert.equal(p.text.includes('{'), depth >= 3, p.text);
                }
            });
        }
    }
}

test('the four operations are what both types start with', () => {
    for (const id of ['expressions', 'equations']) {
        const field = findType(id).fields.find((f) => f.name === 'operations');
        assert.deepEqual(field.default, ['+', '-', 'x', ':']);
    }
});

test('squares and roots need one of + - x : with them', () => {
    for (const type of ['expressions', 'equations']) {
        const outcome = generateTest({ type, count: 5, operations: ['^', '√'], brackets: '0', difficulty: 'easy' });
        assert.equal(outcome.error, 'Pick at least one of + - x : as well.');
    }
});

test('equations text file fits an A4 page across and asks for a', () => {
    for (const withAnswers of [false, true]) {
        const { test: worksheet } = generateTest({ type: 'equations', count: 60,
            operations: [...ALL_OPS, '^', '√'], brackets: '3', difficulty: 'hard' });
        const text = buildText(worksheet, withAnswers);
        for (const line of text.split('\n')) {
            assert.ok(line.length <= 80, 'too wide: ' + line);
        }
        for (const p of worksheet.problems) {
            assert.ok(text.includes(p.text + '   a = ' + (withAnswers ? p.answer : '_')), p.text);
        }
    }
});
