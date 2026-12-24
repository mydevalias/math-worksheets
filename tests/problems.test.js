import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest, buildText, buildStepsText, isCorrect } from '../js/worksheet.js';
import { findType, PROBLEM_TYPES, TOPICS } from '../js/problem-types/index.js';

// ---------- An independent calculator ----------

// Works an expression out: brackets become parentheses, x and : become * and /.
// Unless `anyNumber`, every step must be a whole number of at least 1, nothing is
// multiplied or divided by 1, and `onStep(op, left, right)` sees every operation.
function evaluate(text, { anyNumber = false, onStep = () => {} } = {}) {
    const tokens = text.replace(/[[{]/g, '(').replace(/[\]}]/g, ')').match(/\d+|[()+\-x:²³√]/g);
    let position = 0;

    function step(op, left, right, value) {
        if (!anyNumber) {
            assert.ok(Number.isInteger(value) && value >= 1, 'step ' + left + ' ' + op + ' ' + right + ' is not a whole number of at least 1 in ' + text);
            if (op === 'x' || op === ':') {
                assert.ok(right >= 2 && (op === ':' || left >= 2), 'x 1 or : 1 in ' + text);
            }
            onStep(op, left, right, value);
        }
        return value;
    }
    function factor() {
        const token = tokens[position++];
        let value;
        if (token === '√') {
            value = Math.sqrt(factor());
            assert.ok(anyNumber || Number.isInteger(value), 'root of a non-square in ' + text);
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
            const op = tokens[position++];
            const right = factor();
            value = step(op, value, right, op === 'x' ? value * right : value / right);
        }
        return value;
    }
    function sum() {
        let value = product();
        while (tokens[position] === '+' || tokens[position] === '-') {
            const op = tokens[position++];
            const right = product();
            value = step(op, value, right, op === '+' ? value + right : value - right);
        }
        return value;
    }
    const result = sum();
    assert.equal(position, tokens.length, 'leftover tokens in ' + text);
    return result;
}

// What a pupil gets working strictly left to right, still doing brackets first.
function leftToRight(text) {
    const tokens = text.replace(/[[{]/g, '(').replace(/[\]}]/g, ')').match(/√\d+|\d+[²³]?|[()+\-x:]/g);
    let position = 0;
    function operand() {
        const token = tokens[position++];
        if (token === '(') {
            const value = group();
            position++;
            return value;
        }
        return evaluate(token, { anyNumber: true });
    }
    function group() {
        let value = operand();
        while (position < tokens.length && tokens[position] !== ')') {
            const op = tokens[position++];
            const right = operand();
            value = { '+': value + right, '-': value - right, 'x': value * right, ':': value / right }[op];
        }
        return value;
    }
    return group();
}

// Every pair of brackets: [openIndex, closeIndex]
function bracketPairs(text) {
    const pairs = [];
    const open = [];
    for (let i = 0; i < text.length; i++) {
        if ('([{'.includes(text[i])) {
            open.push(i);
        } else if (')]}'.includes(text[i])) {
            pairs.push([open.pop(), i]);
        }
    }
    return pairs;
}

const FOUR = ['+', '-', 'x', ':'];

// The operations a problem shows: n² and n³ count as ^.
function operationsUsed(text) {
    const used = new Set();
    for (const symbol of text.match(/[+\-x:²³√]/g) || []) {
        used.add(symbol === '²' || symbol === '³' ? '^' : symbol);
    }
    return used;
}

function shapeOf(text) {
    return text.replace(/√\d+|\d+[²³]|\d+|a/g, 'n');
}

// ---------- Expressions and equations ----------

const OP_SETS = [
    FOUR, ['+', '-'], ['x', ':'], [':'], ['-'], ['+', 'x'], ['-', ':'],
    [...FOUR, '^', '√'], ['+', '-', '^'], ['x', ':', '√'], ['-', 'x', ':', '^'],
];

// Checks shared by expressions and equations; `expression` is the left side with a filled in.
function checkExpression(expression, answer, settings) {
    const { operations, brackets, difficulty } = settings;
    const easy = difficulty === 'easy';
    assert.equal(evaluate(expression, {
        onStep(op, left, right, value) {
            if (easy && op === 'x') {
                assert.ok(left <= 10 && right <= 10, 'beyond the times tables: ' + expression);
            }
            if (easy && op === ':') {
                assert.ok(right <= 10 && value <= 10, 'beyond the times tables: ' + expression);
            }
        },
    }), answer, expression);

    for (const op of operationsUsed(expression)) {
        assert.ok(operations.includes(op), 'unexpected ' + op + ' in ' + expression);
    }
    if (operations.includes('^') || operations.includes('√')) {
        const used = operationsUsed(expression);
        assert.ok(used.has('^') || used.has('√'), 'no square, cube or root in ' + expression);
    }

    const depth = Number(brackets);
    assert.equal(expression.includes('('), depth >= 1, expression);
    assert.equal(expression.includes('['), depth >= 2, expression);
    assert.equal(expression.includes('{'), depth >= 3, expression);

    // Every pair of brackets changes the result: without it the answer is different.
    for (const [open, close] of bracketPairs(expression)) {
        const without = expression.slice(0, open) + expression.slice(open + 1, close) + expression.slice(close + 1);
        assert.notEqual(evaluate(without, { anyNumber: true }), answer, 'useless brackets in ' + expression);
    }

    // The trap: when both kinds of operation are picked, left to right goes wrong.
    // A fixed number of operations can leave no room for it: brackets take depth + 1.
    const four = operations.filter((op) => FOUR.includes(op));
    const bothKinds = four.some((op) => op === '+' || op === '-') && four.some((op) => op === 'x' || op === ':');
    const count = Number(settings.operationCount);
    const noRoom = depth > 0 && count < depth + 2;
    if (bothKinds && !noRoom) {
        assert.notEqual(leftToRight(expression), answer, 'no left-to-right trap in ' + expression);
    }
}

function checkSheet(problems, settings) {
    // Each picked operation about equally often.
    const counts = {};
    for (const p of problems) {
        for (const op of p.text.split(' = ')[0].match(/[+\-x:]/g)) {
            counts[op] = (counts[op] || 0) + 1;
        }
    }
    // (With fewer operations the shape decides: brackets with only + and - always follow a -.)
    const four = settings.operations.filter((op) => FOUR.includes(op));
    if (four.length === 4) {
        const values = four.map((op) => counts[op] || 0);
        // Easy brackets lean on - and :, as x (...) quickly outgrows the times tables.
        assert.ok(Math.min(...values) >= 0.4 * Math.max(...values), 'unbalanced operations: ' + JSON.stringify(counts));
    }

    // Easier first.
    for (let i = 1; i < problems.length; i++) {
        assert.ok(problems[i].difficulty >= problems[i - 1].difficulty, 'not ordered by difficulty');
    }
}

function refusal(settings) {
    const four = settings.operations.filter((op) => FOUR.includes(op));
    const depth = Number(settings.brackets);
    if (depth > 0 && four.length === 1 && (four[0] === '+' || four[0] === 'x')) {
        return /brackets never change the result/;
    }
    if (settings.difficulty === 'easy' && depth === 3 && !four.includes('-') && !four.includes(':')) {
        return /outgrow the times tables/;
    }
    return null;
}

for (const type of ['expressions', 'equations']) {
    for (const difficulty of ['easy', 'medium', 'hard']) {
        for (const brackets of ['0', '1', '2', '3']) {
            for (const operations of OP_SETS) {
                const settings = { type, count: 28, operations, brackets, difficulty };
                test(`${type} ${difficulty}, brackets ${brackets}, ${operations.join('')}`, () => {
                    const outcome = generateTest(settings);
                    const refused = refusal(settings);
                    if (refused) {
                        assert.match(outcome.error, refused);
                        return;
                    }
                    assert.equal(outcome.error, undefined);
                    const problems = outcome.test.problems;
                    assert.equal(problems.length, 28);

                    for (const p of problems) {
                        if (type === 'expressions') {
                            checkExpression(p.text, p.answer, settings);
                            checkExpressionSteps(p);
                        } else {
                            checkEquation(p, settings);
                        }
                    }
                    checkSheet(problems, settings);
                    // A new shape for (nearly) every problem, when there are enough shapes to go round.
                    if (FOUR.every((op) => operations.includes(op))) {
                        const shapes = new Set(problems.map((p) => shapeOf(p.text.split(' = ')[0])));
                        assert.ok(shapes.size >= 22, 'only ' + shapes.size + ' different shapes');
                    }
                });
            }
        }
    }
}

// ---------- A fixed number of operations per problem ----------

function operationsIn(expression) {
    return (expression.match(/ [+\-x:] /g) || []).length;
}

// What the settings page refuses, in the order it checks.
function countRefusal(settings) {
    const four = settings.operations.filter((op) => FOUR.includes(op));
    const depth = Number(settings.brackets);
    const count = Number(settings.operationCount);
    if (depth > 0 && four.length === 1 && (four[0] === '+' || four[0] === 'x')) {
        return /brackets never change the result/;
    }
    let fewest = depth + 1;
    if (!four.includes('-') && !four.includes(':')) {
        fewest = 2 * depth;
    } else if (!four.includes('-') && depth === 3) {
        fewest = 5;
    }
    if (count < fewest) {
        return new RegExp('each problem needs at least ' + fewest + ' operations');
    }
    if (settings.difficulty === 'easy' && count >= 4 && four.length === 1 && (four[0] === 'x' || four[0] === ':')) {
        return /goes past the times tables/;
    }
    return refusal(settings);
}

const COUNT_OP_SETS = [FOUR, ['+', 'x'], ['-', ':'], [':'], ['x'], ['+', 'x', ':'], ['-', 'x', ':', '^'], ['+', '-', '√']];

for (const type of ['expressions', 'equations']) {
    for (const difficulty of ['easy', 'medium', 'hard']) {
        for (const brackets of ['0', '1', '2', '3']) {
            for (const operations of COUNT_OP_SETS) {
                test(`${type} ${difficulty}, brackets ${brackets}, ${operations.join('')}, 2 to 6 operations`, () => {
                    for (const operationCount of ['2', '3', '4', '5', '6']) {
                        const settings = { type, count: 12, operations, brackets, difficulty, operationCount };
                        const outcome = generateTest(settings);
                        const refused = countRefusal(settings);
                        if (refused) {
                            assert.match(outcome.error, refused, JSON.stringify(settings));
                            continue;
                        }
                        assert.equal(outcome.error, undefined, JSON.stringify(settings));
                        assert.equal(outcome.test.problems.length, 12);
                        assert.match(outcome.test.title, new RegExp(', ' + operationCount + ' operations\\)'));
                        for (const p of outcome.test.problems) {
                            const left = p.text.split(' = ')[0];
                            assert.equal(operationsIn(left), Number(operationCount), p.text);
                            if (type === 'expressions') {
                                checkExpression(p.text, p.answer, settings);
                                checkExpressionSteps(p);
                            } else {
                                checkEquation(p, settings);
                            }
                        }
                    }
                });
            }
        }
    }
}

test('mixed is the default number of operations, and keeps 2 to 6 as before', () => {
    for (const id of ['expressions', 'equations']) {
        const field = findType(id).fields.find((f) => f.name === 'operationCount');
        assert.equal(field.default, 'mixed');
    }
    // Saved settings from before the choice existed have no operationCount.
    for (const operationCount of [undefined, 'mixed']) {
        const { test: sheet } = generateTest({ type: 'expressions', count: 28, operations: FOUR, brackets: '1', difficulty: 'hard', operationCount });
        const counts = new Set(sheet.problems.map((p) => operationsIn(p.text)));
        assert.ok(counts.size >= 2, 'one length only: ' + [...counts]);
        assert.doesNotMatch(sheet.title, /operations\)/);
    }
});

// Each working line is worth the answer, and the last one is just the answer.
function checkExpressionSteps(p) {
    assert.ok(p.steps.length >= 1, p.text);
    for (const line of p.steps) {
        assert.ok(line.startsWith('= '), line);
        assert.equal(evaluate(line.slice(2)), p.answer, p.text + ' | ' + line);
    }
    assert.equal(p.steps[p.steps.length - 1], '= ' + p.answer);
}

function checkEquation(p, settings) {
    assert.equal(p.unknown, 'a');
    const [left, right] = p.text.split(' = ');
    assert.equal(left.split('a').length, 2, 'one unknown in ' + p.text);
    assert.doesNotMatch(left, /√a|a[²³]/, p.text);
    assert.ok(Number.isInteger(p.answer) && p.answer >= 1, p.text);
    checkExpression(left.replace('a', String(p.answer)), Number(right), settings);

    // No other a works.
    for (let other = 0; other <= 2 * p.answer + 50; other++) {
        if (other !== p.answer) {
            const value = evaluate(left.replace('a', String(other)), { anyNumber: true });
            assert.ok(Math.abs(value - Number(right)) > 1e-9, p.text + ' also holds for a = ' + other);
        }
    }

    // Each working line "part = ... = value" holds with a filled in, and ends at a = answer.
    for (const line of p.steps) {
        const sides = line.split(' = ');
        const value = Number(sides[sides.length - 1]);
        assert.equal(evaluate(sides[0].replace('a', String(p.answer))), value, p.text + ' | ' + line);
        for (const middle of sides.slice(1, -1)) {
            assert.equal(evaluate(middle, { anyNumber: true }), value, p.text + ' | ' + line);
        }
    }
    const last = p.steps[p.steps.length - 1];
    assert.ok(last.startsWith('a = ') && last.endsWith(' = ' + p.answer), last);
}

// ---------- Put in the brackets ----------

// Every way to put one pair of brackets around two or more numbers (not all of them),
// worked out by the independent calculator above.
function placementsGiving(flat, value) {
    const parts = flat.split(' ');
    const count = (parts.length + 1) / 2;
    const found = [];
    for (let first = 0; first < count; first++) {
        for (let last = first + 1; last < count; last++) {
            if (first === 0 && last === count - 1) {
                continue;
            }
            const withBrackets = parts.map((part, i) => {
                if (i === 2 * first) {
                    return '(' + part;
                }
                return i === 2 * last ? part + ')' : part;
            }).join(' ');
            if (Math.abs(evaluate(withBrackets, { anyNumber: true }) - value) < 1e-9) {
                found.push(withBrackets);
            }
        }
    }
    return found;
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    for (const operations of [FOUR, ['+', 'x'], ['-', ':'], ['+', '-', 'x']]) {
        test(`put in the brackets ${difficulty} ${operations.join('')}`, () => {
            for (const operationCount of ['mixed', '2', '4', '6']) {
                const settings = { type: 'expressions', task: 'brackets', count: 25, operations, difficulty, operationCount };
                const outcome = generateTest(settings);
                if (difficulty === 'hard' && operationCount === '6') {
                    assert.match(outcome.error, /at most 5 operations/);
                    continue;
                }
                assert.equal(outcome.error, undefined, JSON.stringify(settings));
                assert.match(outcome.test.title, /^Put in the brackets/);
                for (const p of outcome.test.problems) {
                    const [flat, result] = p.text.split(' = ');
                    assert.equal(p.prompt, '→');
                    assert.equal(p.answer.replace(/[()]/g, ''), flat, 'the answer is the problem with brackets: ' + p.text);
                    assert.equal((p.answer.match(/\(/g) || []).length, 1, p.answer);
                    assert.doesNotMatch(p.answer, /[[\]{}]/, p.answer);
                    assert.equal(evaluate(p.answer), Number(result), p.answer);
                    // Only one place works, and no brackets at all gives something else.
                    assert.deepEqual(placementsGiving(flat, Number(result)), [p.answer], p.text);
                    assert.notEqual(evaluate(flat, { anyNumber: true }), Number(result), 'no brackets needed: ' + p.text);
                    assert.doesNotMatch(flat, /[x:] 1( |$)|(^| )1 x /, 'x 1 or : 1 in ' + flat);
                    if (operationCount !== 'mixed') {
                        assert.equal(operationsIn(flat), Number(operationCount), p.text);
                    }
                    // Typed with or without spaces, it counts.
                    assert.ok(isCorrect(p, p.answer.replaceAll(' ', '')), p.answer);
                }
            }
        });
    }
}

test('putting in the brackets refuses squares and a single kind of operation', () => {
    const base = { type: 'expressions', task: 'brackets', count: 10, difficulty: 'easy' };
    assert.match(generateTest({ ...base, operations: [...FOUR, '^'] }).error, /\+ - x : only/);
    assert.match(generateTest({ ...base, operations: ['+', '-'] }).error, /change nothing/);
    assert.match(generateTest({ ...base, operations: FOUR, operationCount: '2' }).test.answerHint, /one pair of brackets/);
    // Saved tests from before the choice have no task: they are worked out.
    const old = generateTest({ type: 'expressions', count: 10, operations: FOUR, brackets: '1', difficulty: 'easy' });
    assert.equal(old.test.answerHint, '');
    assert.ok(old.test.problems.every((p) => typeof p.answer === 'number'));
});

test('harder equations take more steps to undo', () => {
    const steps = {};
    for (const difficulty of ['easy', 'hard']) {
        const { test: sheet } = generateTest({ type: 'equations', count: 28, operations: FOUR, brackets: '2', difficulty });
        steps[difficulty] = sheet.problems.reduce((sum, p) => sum + p.steps.length, 0) / sheet.problems.length;
    }
    assert.ok(steps.hard > steps.easy + 1, JSON.stringify(steps));
});

test('the four operations are what both types start with', () => {
    for (const id of ['expressions', 'equations']) {
        const field = findType(id).fields.find((f) => f.name === 'operations');
        assert.deepEqual(field.default, FOUR);
    }
});

test('squares and roots need one of + - x : with them', () => {
    for (const type of ['expressions', 'equations']) {
        const outcome = generateTest({ type, count: 5, operations: ['^', '√'], brackets: '0', difficulty: 'easy' });
        assert.equal(outcome.error, 'Pick at least one of + - x : as well.');
    }
});

// ---------- One operation ----------

function carries(op, a, b) {
    const length = String(Math.max(a, b)).length;
    for (let i = 0; i < length; i++) {
        const x = Math.floor(a / 10 ** i) % 10;
        const y = Math.floor(b / 10 ** i) % 10;
        if (op === 'add' ? x + y >= 10 : x < y) {
            return true;
        }
    }
    return false;
}

for (const operation of ['add', 'sub', 'mul', 'div']) {
    for (const difficulty of ['easy', 'medium', 'hard']) {
        for (const [left, right] of [[1, 1], [3, 2], [4, 4]]) {
            test(`simple ${operation} ${difficulty} ${left}x${right} digits`, () => {
                const settings = { type: 'simple', count: 30, operations: [operation], digitsLeft: left, digitsRight: right, difficulty };
                const outcome = generateTest(settings);
                assert.equal(outcome.error, undefined);
                for (const p of outcome.test.problems) {
                    assert.equal(evaluate(p.text), p.answer, p.text);
                    const [a, b] = p.text.split(/ [+\-x:] /).map(Number);
                    assert.ok(a >= 2 && b >= 2, 'a 1 in ' + p.text);
                    for (const line of p.steps) {
                        if (line.startsWith('check: ')) {
                            const [expression, value] = line.slice(7).split(' = ');
                            assert.equal(evaluate(expression), Number(value), line);
                        } else {
                            // The working of x splits by place: 394 x 41 = 394 x 40 + 394 x 1
                            assert.equal(evaluate(line.slice(2), { anyNumber: true }), p.answer, line);
                        }
                    }
                }
            });
        }
    }
}

for (const operation of ['add', 'sub']) {
    for (const carrying of ['none', 'with']) {
        for (const difficulty of ['easy', 'medium', 'hard']) {
            test(`simple ${operation} ${carrying} carrying, ${difficulty}`, () => {
                const settings = { type: 'simple', count: 30, operations: [operation], digitsLeft: 3, digitsRight: 3, difficulty, carrying };
                const outcome = generateTest(settings);
                assert.equal(outcome.error, undefined);
                for (const p of outcome.test.problems) {
                    const [a, b] = p.text.split(/ [+-] /).map(Number);
                    assert.equal(carries(operation, a, b), carrying === 'with', p.text);
                    assert.equal(evaluate(p.text), p.answer, p.text);
                }
            });
        }
    }
}

test('one operation: all picked ones are used about equally, the longer number first for - and :', () => {
    const settings = { type: 'simple', count: 30, operations: ['add', 'sub', 'mul', 'div'], digitsLeft: 2, digitsRight: 3, difficulty: 'easy', carrying: 'with' };
    const { test: sheet } = generateTest(settings);
    const counts = {};
    for (const p of sheet.problems) {
        assert.equal(evaluate(p.text), p.answer, p.text);
        const [a, sign, b] = p.text.split(' ');
        counts[sign] = (counts[sign] || 0) + 1;
        const longerFirst = sign === '-' || sign === ':';
        assert.deepEqual([a.length, b.length], longerFirst ? [3, 2] : [2, 3], p.text);
        if (sign === '+' || sign === '-') {
            assert.ok(carries(sign === '+' ? 'add' : 'sub', Number(a), Number(b)), p.text);
        }
    }
    assert.equal(Object.keys(counts).length, 4);
    assert.ok(Object.values(counts).every((n) => n >= 6 && n <= 9), JSON.stringify(counts));
});

test('at least one operation has to be picked', () => {
    const simple = { type: 'simple', count: 5, operations: [], digitsLeft: 2, digitsRight: 2, difficulty: 'easy' };
    assert.equal(generateTest(simple).error, 'Pick at least one operation.');
    assert.equal(generateTest({ type: 'missing', count: 5, operations: [], difficulty: 'easy' }).error, 'Pick at least one operation.');
});

// ---------- Division with remainder ----------

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`remainder ${difficulty}`, () => {
        const { test: sheet } = generateTest({ type: 'remainder', count: 40, difficulty });
        for (const p of sheet.problems) {
            const [n, d] = p.text.split(' : ').map(Number);
            const [q, r] = p.answer.split(' r ').map(Number);
            assert.equal(q * d + r, n, p.text);
            assert.ok(r >= 1 && r < d && q >= 2 && d >= 2 && d % 10 !== 0, p.text + ' = ' + p.answer);
        }
    });
}

test('a remainder answer can be typed in several ways', () => {
    const problem = { answer: '9 r 2' };
    for (const typed of ['9 r 2', '9r2', '9 R 2', ' 9  r 2 ', '9 rest 2']) {
        assert.ok(isCorrect(problem, typed), typed);
    }
    for (const typed of ['9', '9 r 3', '92', '']) {
        assert.ok(!isCorrect(problem, typed), typed);
    }
    assert.ok(isCorrect({ answer: 1000 }, '1 000'));
    assert.ok(isCorrect({ answer: 'XLVII' }, 'xlvii'));
});

// ---------- Rounding ----------

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`rounding ${difficulty}`, () => {
        const ups = [];
        const halves = [];
        for (let run = 0; run < 5; run++) {
            const { test: sheet } = generateTest({ type: 'rounding', count: 40, difficulty });
            for (const p of sheet.problems) {
                const [, n, place] = p.text.match(/^(\d+) to the nearest (\d+)$/).map(Number);
                assert.notEqual(n % place, 0, 'already round: ' + p.text);
                assert.equal(p.answer, Math.round(n / place) * place, p.text);
                ups.push(p.answer > n);
                halves.push(n % place === place / 2);
            }
        }
        const upShare = ups.filter(Boolean).length / ups.length;
        assert.ok(upShare > 0.3 && upShare < 0.8, 'rounding up ' + upShare);
        assert.ok(halves.filter(Boolean).length / halves.length > 0.1, 'too few half-way cases');
    });
}

// ---------- Roman numerals ----------

function fromRoman(text) {
    const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let total = 0;
    for (let i = 0; i < text.length; i++) {
        const value = values[text[i]];
        total += i + 1 < text.length && values[text[i + 1]] > value ? -value : value;
    }
    return total;
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`roman ${difficulty}`, () => {
        const largest = { easy: 39, medium: 399, hard: 3999 }[difficulty];
        let withPair = 0;
        let total = 0;
        for (const direction of ['to', 'from', 'both']) {
            // Up to 39 only 8 numbers have a pair, so a short sheet.
            const { test: sheet } = generateTest({ type: 'roman', count: 20, direction, difficulty });
            for (const p of sheet.problems) {
                let n;
                let roman;
                if (typeof p.answer === 'string') {
                    n = Number(p.text.split(' ')[0]);
                    roman = p.answer;
                } else {
                    n = p.answer;
                    roman = p.text;
                }
                assert.ok(direction === 'both' || (direction === 'to') === (typeof p.answer === 'string'), p.text);
                assert.equal(fromRoman(roman), n, p.text);
                assert.ok(n >= 2 && n <= largest && roman.length >= 2, p.text);
                assert.doesNotMatch(roman, /IIII|XXXX|CCCC|VV|LL|DD/, roman);
                withPair += /IV|IX|XL|XC|CD|CM/.test(roman) ? 1 : 0;
                total++;
            }
        }
        // Up to 39 only 8 numbers have a pair (4, 9, 14, ... 39).
        const share = difficulty === 'easy' ? 0.2 : 0.6;
        assert.ok(withPair / total > share, 'subtraction pairs in only ' + withPair + ' of ' + total);
    });
}

// ---------- Missing number ----------

for (const operations of [['+'], [':'], ['+', '-'], ['x', ':'], ['-', 'x', ':'], ['+', '-', 'x', ':']]) {
    for (const difficulty of ['easy', 'medium', 'hard']) {
        test(`missing number ${operations.join('')} ${difficulty}`, () => {
            const largest = { easy: 20, medium: 100, hard: 1000 }[difficulty];
            const { test: sheet } = generateTest({ type: 'missing', count: 40, operations, difficulty });
            const forms = {};
            for (const p of sheet.problems) {
                const [left, right] = p.text.split(' = ');
                assert.equal(evaluate(left.replace('a', p.answer)), Number(right), p.text);
                const numbers = [...p.text.match(/\d+/g).map(Number), p.answer];
                assert.ok(numbers.every((n) => n >= 2), p.text + ' a = ' + p.answer);
                const isSum = /[+-]/.test(p.text);
                assert.ok(operations.includes(p.text.match(/[+\-x:]/)[0]), p.text);
                const [whole, larger, smaller] = numbers.sort((x, y) => y - x);
                assert.ok(whole <= (difficulty === 'easy' && !isSum ? 100 : largest), p.text);
                if (difficulty === 'easy' && !isSum) {
                    assert.ok(larger <= 10 && smaller <= 10, 'beyond the times tables: ' + p.text);
                }
                const [, working, result] = p.steps[0].match(/^a = (.+) = (\d+)$/);
                assert.equal(evaluate(working), p.answer, p.steps[0]);
                assert.equal(Number(result), p.answer);
                const form = left.replace(/\d+/g, 'n');
                forms[form] = (forms[form] || 0) + 1;
            }
            const counts = Object.values(forms);
            // `a` before and after each sign
            assert.equal(counts.length, 2 * operations.length);
            assert.ok(Math.min(...counts) >= 0.4 * Math.max(...counts), JSON.stringify(forms));
        });
    }
}

// ---------- Missing sign ----------

const SIGN_RESULTS = { '+': (x, y) => x + y, '-': (x, y) => x - y, 'x': (x, y) => x * y, ':': (x, y) => x / y };

for (const operations of [['+', '-'], ['x', ':'], ['+', 'x'], ['+', '-', 'x', ':']]) {
    for (const difficulty of ['easy', 'medium', 'hard']) {
        test(`missing sign ${operations.join('')} ${difficulty}`, () => {
            const settings = { type: 'missing', hide: 'sign', count: 40, operations, difficulty };
            const outcome = generateTest(settings);
            assert.equal(outcome.error, undefined);
            assert.match(outcome.test.answerHint, /missing sign/);
            const used = {};
            for (const p of outcome.test.problems) {
                const [, left, right, result] = p.text.match(/^(\d+) \? (\d+) = (\d+)$/).map(Number);
                assert.ok(left >= 2 && right >= 2 && result >= 2, p.text);
                // Exactly one of the four signs fits, whichever were picked.
                const fits = Object.keys(SIGN_RESULTS).filter((sign) => SIGN_RESULTS[sign](left, right) === result);
                assert.deepEqual(fits, [p.answer], p.text);
                assert.ok(operations.includes(p.answer), p.text);
                assert.equal(p.unknown, '?');
                used[p.answer] = (used[p.answer] || 0) + 1;
            }
            assert.deepEqual(Object.keys(used).sort(), [...operations].sort());
            assert.ok(Math.min(...Object.values(used)) >= 0.8 * Math.max(...Object.values(used)), JSON.stringify(used));
            // Mixed down the page, not + - x : + - x : in turn.
            const answers = outcome.test.problems.map((p) => p.answer);
            const inTurn = answers.every((answer, i) => i < operations.length || answer === answers[i - operations.length]);
            assert.ok(!inTurn, 'answers in a fixed order: ' + answers.join(''));
        });
    }
}

test('missing sign needs two or more operations, and missing number is the default', () => {
    const outcome = generateTest({ type: 'missing', hide: 'sign', count: 10, operations: ['+'], difficulty: 'easy' });
    assert.match(outcome.error, /only one sign/);
    assert.equal(findType('missing').fields.find((f) => f.name === 'hide').default, 'number');
    // Saved tests from before the choice have no `hide`: they are missing numbers.
    const old = generateTest({ type: 'missing', count: 10, operations: ['+'], difficulty: 'easy' });
    assert.ok(old.test.problems.every((p) => p.unknown === 'a'));
    assert.equal(old.test.answerHint, '');
});

// ---------- Compare ----------

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`compare ${difficulty}`, () => {
        const counts = { '<': 0, '>': 0, '=': 0 };
        for (let run = 0; run < 5; run++) {
            const { test: sheet } = generateTest({ type: 'compare', count: 40, difficulty });
            for (const p of sheet.problems) {
                const [left, right] = p.text.split(' ? ').map((side) => evaluate(side));
                const sign = left === right ? '=' : left < right ? '<' : '>';
                assert.equal(p.answer, sign, p.text);
                assert.ok(isCorrect(p, sign));
                assert.notEqual(...p.text.split(' ? '), 'the same on both sides: ' + p.text);
                if (difficulty !== 'easy') {
                    assert.ok(Math.abs(left - right) <= 3, 'too far apart: ' + p.text);
                }
                assert.ok(p.steps[0].endsWith(left + ' ' + sign + ' ' + right), p.steps[0]);
                counts[sign]++;
            }
        }
        for (const sign of ['<', '>', '=']) {
            assert.ok(counts[sign] > 0.2 * 200, JSON.stringify(counts));
        }
    });
}

// ---------- Number patterns ----------

// The next number by every rule the numbers fit, worked out from the numbers alone.
function nextNumbers(n) {
    const steps = n.slice(1).map((value, i) => value - n[i]);
    const next = new Set();
    if (steps.every((s) => s === steps[0])) {
        next.add(n[4] + steps[0]);
    }
    if (n.slice(1).every((value, i) => value * n[0] === n[i] * n[1])) {
        next.add(n[4] * n[1] / n[0]);
    }
    const growth = steps.slice(1).map((s, i) => s - steps[i]);
    if (growth.every((g) => g === growth[0])) {
        next.add(n[4] + steps[3] + growth[0]);
    }
    if (steps[0] === steps[2] && steps[1] === steps[3]) {
        next.add(n[4] + steps[0]);
    }
    if (steps.slice(1).every((s, i) => s === 2 * steps[i])) {
        next.add(n[4] + 2 * steps[3]);
    }
    return [...next];
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`patterns ${difficulty}`, () => {
        const { test: sheet } = generateTest({ type: 'patterns', count: 40, difficulty });
        for (const p of sheet.problems) {
            const shown = p.text.replace(', a', '').split(', ').map(Number);
            assert.equal(shown.length, 5, p.text);
            assert.deepEqual(nextNumbers(shown), [p.answer], p.text);
            assert.ok([...shown, p.answer].every((n) => Number.isInteger(n) && n >= 1), p.text);
            const working = p.steps[0].match(/(\d+(?: [+\-x:] \d+)+) = \d+$/);
            assert.ok(working, p.steps[0]);
            assert.equal(evaluate(working[1]), p.answer, p.steps[0]);
        }
        assert.equal(new Set(sheet.problems.map((p) => p.text)).size, 40);
    });
}

// ---------- Units ----------

const UNIT_SIZES = {
    km: 1000000, m: 1000, dm: 100, cm: 10, mm: 1,
    t: 1000000, kg: 1000, g: 1,
    l: 1000, dl: 100, cl: 10, ml: 1,
    h: 3600, min: 60, s: 1,
};

for (const quantity of ['length', 'mass', 'capacity', 'time', 'mixed']) {
    for (const difficulty of ['easy', 'medium', 'hard']) {
        test(`units ${quantity} ${difficulty}`, () => {
            const { test: sheet } = generateTest({ type: 'units', count: 30, quantity, difficulty });
            for (const p of sheet.problems) {
                const parts = p.text.split(' ');
                let amount = 0;
                for (let i = 0; i < parts.length; i += 2) {
                    amount += Number(parts[i]) * UNIT_SIZES[parts[i + 1]];
                }
                if (parts.length === 4) {
                    assert.ok(Number(parts[2]) * UNIT_SIZES[parts[3]] < UNIT_SIZES[parts[1]], 'part too big: ' + p.text);
                }
                assert.equal(p.answer * UNIT_SIZES[p.answerUnit], amount, p.text + ' = ' + p.answer + ' ' + p.answerUnit);
                assert.ok(Number.isInteger(p.answer) && p.answer >= 2, p.text);
            }
        });
    }
}

// ---------- Fraction of a number ----------

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`fractions ${difficulty}`, () => {
        const { test: sheet } = generateTest({ type: 'fractions', count: 40, difficulty });
        for (const p of sheet.problems) {
            const [, n, d, whole] = p.text.match(/^(\d+)\/(\d+) of (\d+)$/).map(Number);
            assert.equal(gcd(n, d), 1, p.text);
            assert.ok(n < d && whole % d === 0, p.text);
            assert.equal(p.answer, whole / d * n, p.text);
            if (difficulty === 'easy') {
                assert.equal(n, 1, p.text);
            } else {
                assert.ok(n >= 2 || d === 2, p.text);
            }
        }
    });
}

// ---------- One A4 page ----------

function defaultSettings(type) {
    const settings = { type: type.id, count: 30 };
    for (const field of type.fields) {
        settings[field.name] = field.default;
    }
    return settings;
}

function hardest(type) {
    const settings = defaultSettings(type);
    if (settings.difficulty) {
        settings.difficulty = 'hard';
    }
    if (settings.brackets) {
        settings.brackets = '3';
        settings.operations = [...FOUR, '^', '√'];
    }
    return settings;
}

// Word problems are tested in word.test.js: they print one page per problem.
for (const type of PROBLEM_TYPES.filter((t) => !t.onePerPage)) {
    test(`${type.id}: test and answers fit one A4 page, working fits A4 pages`, () => {
        for (const settings of [defaultSettings(type), hardest(type)]) {
            const outcome = generateTest(settings);
            assert.equal(outcome.error, undefined, JSON.stringify(settings));
            for (const withAnswers of [false, true]) {
                const lines = buildText(outcome.test, withAnswers).split('\n');
                assert.ok(lines.length <= 60, type.id + ' took ' + lines.length + ' lines');
                for (const line of lines) {
                    assert.ok(line.length <= 80, 'too wide: ' + line);
                }
            }
            for (const page of buildStepsText(outcome.test).split('\f')) {
                const lines = page.split('\n');
                assert.ok(lines.length <= 61, 'working page of ' + lines.length + ' lines');
                for (const line of lines) {
                    assert.ok(line.length <= 80, 'too wide: ' + line);
                }
            }
        }
    });
}

test('the whole page is used: the free lines become room to work', () => {
    const multiplications = { type: 'simple', operations: ['mul'], digitsLeft: 2, digitsRight: 3, difficulty: 'hard' };
    const lines = buildText(generateTest({ ...multiplications, count: 30 }).test, false).split('\n');
    const rows = lines.map((line, i) => (/^ *\d+\) /.test(line) ? i : -1)).filter((i) => i >= 0);
    assert.equal(rows.length, 10);
    assert.equal(rows[1] - rows[0], 5, 'four blank lines under each row');

    for (let count = 1; count <= 160; count++) {
        const used = buildText(generateTest({ ...multiplications, count }).test, false).split('\n').length;
        const problemRows = Math.ceil(count / 3);
        assert.ok(used <= 60, count + ' problems took ' + used + ' lines');
        assert.ok(60 - used < problemRows, count + ' problems left ' + (60 - used) + ' lines unused');
    }
});

test('more problems than fit one page are refused, saying how many fit', () => {
    const outcome = generateTest({ type: 'equations', count: 150, operations: FOUR, brackets: '3', difficulty: 'hard' });
    assert.match(outcome.error, /^Only \d+ problems like these fit on one A4 page/);
    const fit = Number(outcome.error.match(/\d+/)[0]);
    const again = generateTest({ type: 'equations', count: fit, operations: FOUR, brackets: '3', difficulty: 'hard' });
    assert.equal(again.error, undefined);
});

test('text file has every problem, its answer and its unit', () => {
    const { test: sheet } = generateTest({ type: 'units', count: 20, quantity: 'length', difficulty: 'medium' });
    const text = buildText(sheet, true);
    for (const p of sheet.problems) {
        assert.ok(text.includes(p.text + ' = ' + p.answer), p.text);
    }
    const working = buildStepsText(sheet);
    for (const p of sheet.problems) {
        assert.ok(working.includes(p.steps[0]), p.steps[0]);
    }
});

test('every problem type is in exactly one topic, and every topic has a type', () => {
    const listed = TOPICS.flatMap((topic) => topic.types);
    assert.deepEqual([...listed].sort(), PROBLEM_TYPES.map((type) => type.id).sort());
    for (const topic of TOPICS) {
        assert.ok(topic.types.length >= 1 && topic.types.length <= 6, topic.id + ' has ' + topic.types.length + ' types');
    }
});
