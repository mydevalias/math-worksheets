// Order-of-operations expressions, built the way a teacher writes them:
//
//   1. The shape: which operations go where. Brackets appear only where they
//      change the order, e.g. 4 x (3 + 5), never 13 + (10 x 4).
//   2. The numbers, worked backwards from the answer: 36 -> 4 x 9 -> 4 x (15 - 6).
//      Every step is then a whole number of at least 1 by construction: divisions
//      are exact, subtractions never go below 1, and there is no x 1, : 1 or + 0.
//
// When both kinds of operation are picked (+ or - with x or :), every problem also
// has a "trap": working strictly left to right gives a wrong answer. (Not when a fixed
// number of operations leaves no room for one beside the brackets.)
//
// Used by expressions.js and equations.js. The expression is a tree:
//   number: { leaf: true, value, form }   form: 'number', 'square', 'cube' or 'root'
//   operation: { op, left, right, value }
// and `bracket` on a node is the index into BRACKETS when it is written in brackets.

import { randomInt, pickOne, shuffle } from '../random.js';

export const FOUR_OPERATIONS = ['+', '-', 'x', ':'];
export const EXTRAS = ['^', '√'];

const BRACKETS = [['(', ')'], ['[', ']'], ['{', '}']];
const SIDES = ['left', 'right'];

// maxNumber: largest plain number; maxValue: largest result of any step;
// maxFactor: largest multiplier and divisor; tablesOnly: both factors of a product,
// and divisor and result of a division, are at most maxFactor (the times tables).
// plainOps: how many operations without brackets; extraOps: how many more around brackets.
// maxBase: largest number squared or under a root; maxCubeBase: largest number cubed.
export const LEVELS = {
    easy: { maxNumber: 20, maxValue: 100, maxFactor: 10, tablesOnly: true, plainOps: [2, 3], extraOps: [0, 1], maxBase: 10, maxCubeBase: 3 },
    medium: { maxNumber: 100, maxValue: 1000, maxFactor: 10, tablesOnly: false, plainOps: [2, 3], extraOps: [0, 1], maxBase: 15, maxCubeBase: 5 },
    hard: { maxNumber: 500, maxValue: 10000, maxFactor: 12, tablesOnly: false, plainOps: [3, 4], extraOps: [1, 2], maxBase: 20, maxCubeBase: 9 },
};

// How often a number that can be written as a square, cube or root is written that way.
const EXTRA_CHANCE = 0.4;

// Work allowed for one try at filling in numbers, so a bad shape is dropped quickly.
const STEP_LIMIT = 400;

const LEAF = { leaf: true };

function isProduct(op) {
    return op === 'x' || op === ':';
}

// Whether a child must be in brackets to be worked out before its parent.
function needsBrackets(parentOp, side, childOp) {
    if (isProduct(parentOp) && !isProduct(childOp)) {
        return true;
    }
    // a - (b + c) and a : (b x c): the same rank on the right of - or : also needs them
    return side === 'right' && (parentOp === '-' || parentOp === ':') && isProduct(parentOp) === isProduct(childOp);
}

// The operations a child may have without brackets. On the right only a higher rank:
// a + b x c, but never a x (b : c) written as a x b : c, since a pupil reads left
// to right and would work out a x b first. So the expression is worked out in the
// same order it is read.
function plainChildOps(parentOp, side, ops) {
    if (side === 'left') {
        return ops.filter((op) => !needsBrackets(parentOp, side, op));
    }
    if (isProduct(parentOp)) {
        return [];
    }
    return ops.filter(isProduct);
}

// The operations a child may have so that brackets around it are needed.
function bracketChildOps(parentOp, side, ops) {
    return ops.filter((op) => needsBrackets(parentOp, side, op));
}

// ---------- Settings ----------

export function chainOperations(settings) {
    return settings.operations.filter((op) => FOUR_OPERATIONS.includes(op));
}

// The number of + - x : in every problem, or null for as many as the difficulty gives.
// Saved settings from before this choice existed have none: they get the mixed default.
export function fixedOperationCount(settings) {
    if (settings.operationCount === undefined || settings.operationCount === 'mixed') {
        return null;
    }
    return Number(settings.operationCount);
}

// Brackets nested `depth` deep take an operation inside each pair and one outside them all.
// With only + and x a bracket matters only as a sum times something, e.g. [(2 + 3) x 4 + 1] x 2,
// so each pair takes two. Without -, ( ) [ ] { } with 4 operations almost never works out
// (found by trying every choice), so it takes 5.
function fewestOperations(depth, ops) {
    if (!ops.includes('-') && !ops.includes(':')) {
        return 2 * depth;
    }
    if (!ops.includes('-') && depth === 3) {
        return 5;
    }
    return depth + 1;
}

// Every problem gets a trap when both kinds of operation are picked and there is room for one:
// with brackets, the trap takes one operation more than the brackets do.
function wantsTrap(ops, depth, count) {
    const bothKinds = ops.some((op) => !isProduct(op)) && ops.some(isProduct);
    if (!bothKinds || count === null) {
        return bothKinds;
    }
    return depth === 0 ? count >= 2 : count >= depth + 2;
}

function extraOperations(settings) {
    return settings.operations.filter((op) => EXTRAS.includes(op));
}

// Returns an error message, or '' when the settings are usable.
export function validateExpressionSettings(settings) {
    if (!Array.isArray(settings.operations) || settings.operations.length === 0) {
        return 'Pick at least one operation.';
    }
    for (const op of settings.operations) {
        if (!FOUR_OPERATIONS.includes(op) && !EXTRAS.includes(op)) {
            return 'Unknown operation: ' + op;
        }
    }
    const ops = chainOperations(settings);
    if (ops.length === 0) {
        return 'Pick at least one of + - x : as well.';
    }
    const brackets = Number(settings.brackets);
    if (!(brackets >= 0 && brackets <= 3)) {
        return 'Unknown bracket choice.';
    }
    if (brackets > 0 && !ops.some((op) => SIDES.some((side) => bracketChildOps(op, side, ops).length > 0))) {
        return 'With only ' + ops[0] + ', brackets never change the result. Add another operation, or pick no brackets.';
    }
    if (!LEVELS[settings.difficulty]) {
        return 'Unknown difficulty.';
    }
    const count = fixedOperationCount(settings);
    if (count !== null && !(Number.isInteger(count) && count >= 2 && count <= 6)) {
        return 'Unknown number of operations.';
    }
    if (count !== null && count < fewestOperations(brackets, ops)) {
        return 'With these brackets and operations, each problem needs at least ' +
            fewestOperations(brackets, ops) + ' operations. Pick a bigger number or fewer brackets.';
    }
    // 2 x 2 x 2 x 2 x 2 is already 32, and 100 : 2 : 2 : 2 : 2 is no whole number.
    if (count !== null && count >= 4 && settings.difficulty === 'easy' && ops.length === 1 && isProduct(ops[0])) {
        return 'On easy, only ' + ops[0] + ' with 4 or more operations goes past the times tables. Pick fewer operations or add another one.';
    }
    // Each x (...) multiplies a bracket, and three of them outgrow the times tables.
    if (settings.difficulty === 'easy' && brackets === 3 && !ops.includes('-') && !ops.includes(':')) {
        return 'On easy, ( ) [ ] { } need - or : as well: with only + and x the numbers outgrow the times tables.';
    }
    return '';
}

// ---------- Shape ----------

// Picks among items ({ op, ... }) favouring operations used least so far on the sheet,
// so that every chosen operation turns up about equally often.
function pickBalanced(items, ctx) {
    const ops = [...new Set(items.map((item) => item.op))];
    const count = (op) => ctx.counts[op] || 0;
    const least = Math.min(...ops.map(count));
    const rare = ops.filter((op) => count(op) === least);
    const op = Math.random() < 0.75 ? pickOne(rare) : pickOne(ops);
    ctx.counts[op] = count(op) + 1;
    return pickOne(items.filter((item) => item.op === op));
}

// `opCount` operations with no brackets needed anywhere; the top one from `allowed`.
function makePlain(opCount, allowed, ctx) {
    if (opCount === 0 || allowed.length === 0) {
        return LEAF;
    }
    const { op } = pickBalanced(allowed.map((o) => ({ op: o })), ctx);
    const leftOps = plainChildOps(op, 'left', ctx.ops);
    const rightOps = plainChildOps(op, 'right', ctx.ops);
    const rest = opCount - 1;
    let leftCount = randomInt(0, rest);
    if (rightOps.length === 0) {
        leftCount = rest;
    } else if (leftOps.length === 0) {
        leftCount = 0;
    }
    return { op, left: makePlain(leftCount, leftOps, ctx), right: makePlain(rest - leftCount, rightOps, ctx) };
}

// Brackets nested `need` deep; the top operation from `allowed`; about `extra` more operations.
function makeBracketed(need, extra, allowed, ctx) {
    ctx.calls++;
    if (ctx.calls > 60) {
        return null;
    }
    const choices = [];
    const wrappers = [];
    for (const op of allowed) {
        for (const side of SIDES) {
            const inner = bracketChildOps(op, side, ctx.ops);
            if (inner.length > 0) {
                choices.push({ op, side, inner });
            }
            const plain = plainChildOps(op, side, ctx.ops);
            if (plain.length > 0) {
                wrappers.push({ op, side, plain });
            }
        }
    }

    // An operation around the bracketed part, e.g. the 5 + in 5 + 3 x (4 + 2)
    const wrap = wrappers.length > 0 && (choices.length === 0 || (extra > 0 && Math.random() < 0.4));
    if (wrap) {
        const wrapper = pickBalanced(wrappers, ctx);
        const inside = makeBracketed(need, Math.max(0, extra - 1), wrapper.plain, ctx);
        if (inside === null) {
            return null;
        }
        if (wrapper.side === 'left') {
            return { op: wrapper.op, left: inside, right: LEAF };
        }
        return { op: wrapper.op, left: LEAF, right: inside };
    }
    if (choices.length === 0) {
        return null;
    }

    const choice = pickBalanced(choices, ctx);
    const innerExtra = randomInt(0, extra);
    let inner;
    if (need === 1) {
        inner = makePlain(1 + innerExtra, choice.inner, ctx);
    } else {
        inner = makeBracketed(need - 1, innerExtra, choice.inner, ctx);
    }
    if (inner === null) {
        return null;
    }
    const otherSide = choice.side === 'left' ? 'right' : 'left';
    const other = makePlain(extra - innerExtra, plainChildOps(choice.op, otherSide, ctx.ops), ctx);
    if (choice.side === 'left') {
        return { op: choice.op, left: inner, right: other };
    }
    return { op: choice.op, left: other, right: inner };
}

// Marks which nodes are written in brackets, and which kind: ( ) inside [ ] inside { }.
// Returns how deep the brackets go.
function markBrackets(node) {
    if (node.leaf) {
        return 0;
    }
    let depth = 0;
    for (const side of SIDES) {
        const child = node[side];
        let childDepth = markBrackets(child);
        if (!child.leaf) {
            child.bracket = null;
            if (needsBrackets(node.op, side, child.op)) {
                child.bracket = childDepth;
                childDepth++;
            }
        }
        depth = Math.max(depth, childDepth);
    }
    return depth;
}

function countOps(node) {
    if (node.leaf) {
        return 0;
    }
    return 1 + countOps(node.left) + countOps(node.right);
}

// Copies a shape so that leaves are separate objects that can each get a number.
function copyShape(node) {
    if (node.leaf) {
        return { leaf: true };
    }
    return { op: node.op, left: copyShape(node.left), right: copyShape(node.right) };
}

// ---------- Numbers ----------

// The largest number a child may be: a plain number is at most maxNumber, except the
// number being divided, which may be as big as maxNumber times a divisor.
function childMax(node, side, level) {
    if (!node[side].leaf) {
        return level.maxValue;
    }
    if (node.op === ':' && side === 'left') {
        return Math.min(level.maxValue, level.maxNumber * level.maxFactor);
    }
    return level.maxNumber;
}

function perfectPowers(low, high, level) {
    const values = [];
    for (let base = 2; base <= level.maxBase; base++) {
        if (base * base >= low && base * base <= high) {
            values.push(base * base);
        }
    }
    for (let base = 2; base <= level.maxCubeBase; base++) {
        if (base ** 3 >= low && base ** 3 <= high) {
            values.push(base ** 3);
        }
    }
    return values;
}

// Ways to split `value` over the node's operation: [left, right] pairs, shuffled.
// For + and - a sample, as there can be thousands.
function splits(node, value, level, ctx) {
    const leftMax = childMax(node, 'left', level);
    const rightMax = childMax(node, 'right', level);
    const pairs = [];
    if (node.op === '+') {
        const low = Math.max(1, value - rightMax);
        const high = Math.min(value - 1, leftMax);
        if (low > high) {
            return pairs;
        }
        for (let i = 0; i < 6; i++) {
            const a = randomInt(low, high);
            pairs.push([a, value - a]);
        }
        if (ctx.wantsPowers) {
            for (const square of perfectPowers(Math.max(1, value - leftMax), Math.min(value - 1, rightMax), level)) {
                pairs.push([value - square, square]);
            }
        }
    } else if (node.op === '-') {
        const high = Math.min(rightMax, leftMax - value);
        if (high < 1) {
            return pairs;
        }
        for (let i = 0; i < 6; i++) {
            const b = randomInt(1, high);
            pairs.push([value + b, b]);
        }
        if (ctx.wantsPowers) {
            for (const square of perfectPowers(1, high, level)) {
                pairs.push([value + square, square]);
            }
        }
    } else if (node.op === 'x') {
        for (let small = 2; small * small <= value; small++) {
            if (value % small !== 0) {
                continue;
            }
            const big = value / small;
            const fits = level.tablesOnly ? big <= level.maxFactor : small <= level.maxFactor;
            if (!fits) {
                continue;
            }
            for (const [p, q] of [[small, big], [big, small]]) {
                if (p <= leftMax && q <= rightMax) {
                    pairs.push([p, q]);
                }
            }
        }
    } else {
        if (level.tablesOnly && value > level.maxFactor) {
            return pairs;
        }
        for (let d = 2; d <= Math.min(level.maxFactor, rightMax); d++) {
            if (value * d <= leftMax) {
                pairs.push([value * d, d]);
            }
        }
    }
    return shuffle(pairs);
}

function canMake(node, value, max, level, ctx) {
    if (value < 1 || value > max) {
        return false;
    }
    return node.leaf || splits(node, value, level, ctx).length > 0;
}

// Fills in numbers so that the node is worth `value`; null when it cannot.
function assign(node, value, max, level, ctx) {
    ctx.steps++;
    if (ctx.steps > STEP_LIMIT || value < 1 || value > max) {
        return null;
    }
    if (node.leaf) {
        return { leaf: true, value, form: 'number' };
    }
    const leftMax = childMax(node, 'left', level);
    const rightMax = childMax(node, 'right', level);
    for (const [l, r] of splits(node, value, level, ctx).slice(0, 6)) {
        if (!canMake(node.left, l, leftMax, level, ctx) || !canMake(node.right, r, rightMax, level, ctx)) {
            continue;
        }
        const left = assign(node.left, l, leftMax, level, ctx);
        if (left === null) {
            continue;
        }
        const right = assign(node.right, r, rightMax, level, ctx);
        if (right === null) {
            continue;
        }
        return { op: node.op, left, right, value };
    }
    return null;
}

function leaves(node, depth = 0, parent = null, side = null, list = []) {
    if (node.leaf) {
        list.push({ node, depth, parentOp: parent ? parent.op : null, side });
        return list;
    }
    leaves(node.left, depth + 1, node, 'left', list);
    leaves(node.right, depth + 1, node, 'right', list);
    return list;
}

// The ways a number can be written with the picked squares, cubes and roots.
function extraForms(value, extras, level) {
    const forms = [];
    if (extras.includes('√') && value >= 2 && value <= level.maxBase) {
        forms.push('root');
    }
    if (extras.includes('^')) {
        const square = Math.round(Math.sqrt(value));
        if (square >= 2 && square <= level.maxBase && square * square === value) {
            forms.push('square');
        }
        const cube = Math.round(Math.cbrt(value));
        if (cube >= 2 && cube <= level.maxCubeBase && cube ** 3 === value) {
            forms.push('cube');
        }
    }
    return forms;
}

// Writes some numbers as squares, cubes or roots, at least one. False when none can be.
function addExtras(tree, extras, level, hiddenLeaf) {
    const candidates = leaves(tree).filter((spot) => spot.node !== hiddenLeaf && extraForms(spot.node.value, extras, level).length > 0);
    if (candidates.length === 0) {
        return false;
    }
    const chosen = candidates.filter(() => Math.random() < EXTRA_CHANCE);
    if (chosen.length === 0) {
        chosen.push(pickOne(candidates));
    }
    for (const spot of chosen) {
        spot.node.form = pickOne(extraForms(spot.node.value, extras, level));
    }
    return true;
}

// ---------- Writing it out ----------

function numberText(node) {
    if (node.form === 'square') {
        return Math.round(Math.sqrt(node.value)) + '²';
    }
    if (node.form === 'cube') {
        return Math.round(Math.cbrt(node.value)) + '³';
    }
    if (node.form === 'root') {
        return '√' + node.value * node.value;
    }
    return String(node.value);
}

// The expression as text. `leafText` writes a number; the node itself is written
// without its own brackets.
function render(node, leafText = numberText, isTop = true) {
    let text;
    if (node.leaf) {
        text = leafText(node);
    } else {
        text = render(node.left, leafText, false) + ' ' + node.op + ' ' + render(node.right, leafText, false);
    }
    if (!isTop && node.bracket !== null && node.bracket !== undefined) {
        const [open, close] = BRACKETS[node.bracket];
        text = open + text + close;
    }
    return text;
}

// What a pupil gets by working strictly left to right (still doing brackets first).
function leftToRight(node) {
    const tokens = [];
    function collect(n, isTop) {
        const bracketed = !isTop && n.bracket !== null && n.bracket !== undefined;
        if (bracketed) {
            tokens.push('(');
        }
        if (n.leaf) {
            tokens.push(n.value);
        } else {
            collect(n.left, false);
            tokens.push(n.op);
            collect(n.right, false);
        }
        if (bracketed) {
            tokens.push(')');
        }
    }
    collect(node, true);

    let position = 0;
    function operand() {
        const token = tokens[position++];
        if (token === '(') {
            const value = group();
            position++;
            return value;
        }
        return token;
    }
    function group() {
        let value = operand();
        while (position < tokens.length && tokens[position] !== ')') {
            const op = tokens[position++];
            const right = operand();
            if (op === '+') {
                value = value + right;
            } else if (op === '-') {
                value = value - right;
            } else if (op === 'x') {
                value = value * right;
            } else {
                value = value / right;
            }
        }
        return value;
    }
    return group();
}

// The expression as a list of numbers, operations and numbered bracket marks.
function tokensOf(node, list = [], isTop = true) {
    const bracketed = !isTop && node.bracket !== null && node.bracket !== undefined;
    const mark = list.length;
    if (bracketed) {
        list.push({ open: mark });
    }
    if (node.leaf) {
        list.push(node.value);
    } else {
        tokensOf(node.left, list, false);
        list.push(node.op);
        tokensOf(node.right, list, false);
    }
    if (bracketed) {
        list.push({ close: mark });
    }
    return list;
}

// Works out a token list the normal way: brackets, then x and :, then + and -.
function evaluateTokens(tokens) {
    let position = 0;
    function factor() {
        const token = tokens[position++];
        if (typeof token === 'object') {
            const value = sum();
            position++;
            return value;
        }
        return token;
    }
    function product() {
        let value = factor();
        while (tokens[position] === 'x' || tokens[position] === ':') {
            const op = tokens[position++];
            const right = factor();
            value = op === 'x' ? value * right : value / right;
        }
        return value;
    }
    function sum() {
        let value = product();
        while (tokens[position] === '+' || tokens[position] === '-') {
            const op = tokens[position++];
            const right = product();
            value = op === '+' ? value + right : value - right;
        }
        return value;
    }
    return sum();
}

// Whether every pair of brackets changes the result. They always change the order,
// but numbers can cancel out, as in 50 - [9 + 81 - (85 - 4)], where 81 - 81 makes
// the [ ] pointless. Such problems are not kept.
function bracketsAllMatter(tree) {
    const tokens = tokensOf(tree);
    const value = evaluateTokens(tokens);
    for (const token of tokens) {
        if (token !== null && typeof token === 'object' && 'open' in token) {
            const mark = token.open;
            const without = tokens.filter((t) => !(t !== null && typeof t === 'object' && (t.open === mark || t.close === mark)));
            if (Math.abs(evaluateTokens(without) - value) < 1e-9) {
                return false;
            }
        }
    }
    return true;
}

// ---------- Worked solution ----------

function copyTree(node) {
    if (node.leaf) {
        return { leaf: true, value: node.value, form: node.form, bracket: node.bracket, hidden: node.hidden };
    }
    return { op: node.op, left: copyTree(node.left), right: copyTree(node.right), value: node.value, bracket: node.bracket };
}

function hasBracketInside(node) {
    if (node.leaf) {
        return false;
    }
    return SIDES.some((side) => {
        const child = node[side];
        return (!child.leaf && child.bracket !== null && child.bracket !== undefined) || hasBracketInside(child);
    });
}

// Replaces nodes for which `pick(node, parent)` is true by their value. True if any was.
function collapse(node, pick, parent = null) {
    let changed = false;
    for (const side of SIDES) {
        const child = node[side];
        if (child.leaf) {
            continue;
        }
        if (pick(child, node)) {
            node[side] = { leaf: true, value: child.value, form: 'number', bracket: null };
            changed = true;
        } else if (collapse(child, pick, node)) {
            changed = true;
        }
    }
    return changed;
}

// The lines of the worked solution, the way it is done at school: squares and roots
// first, then the innermost brackets, then x and :, then + and -.
export function solutionSteps(tree) {
    const work = { leaf: false, op: '+', left: copyTree(tree), right: { leaf: true, value: 0 } };
    const lines = [];
    function show() {
        lines.push('= ' + render(work.left));
    }
    const powers = leaves(work.left).filter((spot) => spot.node.form !== 'number');
    if (powers.length > 0) {
        for (const spot of powers) {
            spot.node.form = 'number';
        }
        show();
    }
    for (let guard = 0; guard < 10 && !work.left.leaf; guard++) {
        const innermost = (n) => n.bracket !== null && n.bracket !== undefined && !hasBracketInside(n);
        if (collapse(work, (n) => n !== work.left && innermost(n))) {
            show();
            continue;
        }
        const hasSum = (n) => !n.leaf && (!isProduct(n.op) || hasSum(n.left) || hasSum(n.right));
        const productUnderSum = (n, parent) => isProduct(n.op) && parent !== work && !isProduct(parent.op);
        if (!isProduct(work.left.op) && hasSum(work.left) && collapse(work, productUnderSum)) {
            show();
            continue;
        }
        work.left = { leaf: true, value: work.left.value, form: 'number', bracket: null };
        show();
    }
    return lines;
}

// Writes a known part next to an operation: with the brackets it had in the problem,
// or with ( ) when the new operation needs them.
function operandText(node, op, side) {
    const text = render(node);
    if (node.leaf) {
        return text;
    }
    if (node.bracket !== null && node.bracket !== undefined) {
        const [open, close] = BRACKETS[node.bracket];
        return open + text + close;
    }
    if (needsBrackets(op, side, node.op) || !isProduct(node.op)) {
        return '(' + text + ')';
    }
    return text;
}

// The lines that undo the equation, one operation at a time, down to a = answer.
function equationSteps(tree, hiddenLeaf) {
    const lines = [];
    const hiddenText = (leaf) => (leaf === hiddenLeaf ? 'a' : numberText(leaf));
    let node = tree;
    let result = tree.value;
    while (!node.leaf) {
        const hiddenOnLeft = contains(node.left, hiddenLeaf);
        const unknownSide = hiddenOnLeft ? node.left : node.right;
        const known = hiddenOnLeft ? node.right : node.left;
        const k = known.value;
        let inverse;
        let next;
        if (node.op === '+') {
            inverse = [result, '-', known, 'right'];
            next = result - k;
        } else if (node.op === 'x') {
            inverse = [result, ':', known, 'right'];
            next = result / k;
        } else if (node.op === '-' && hiddenOnLeft) {
            inverse = [result, '+', known, 'right'];
            next = result + k;
        } else if (node.op === '-') {
            inverse = [known, '-', result, 'left'];
            next = k - result;
        } else if (hiddenOnLeft) {
            inverse = [result, 'x', known, 'right'];
            next = result * k;
        } else {
            inverse = [known, ':', result, 'left'];
            next = k / result;
        }
        const [first, op, second, knownSide] = inverse;
        const knownText = operandText(known, op, knownSide);
        let working = knownSide === 'right' ? first + ' ' + op + ' ' + knownText : knownText + ' ' + op + ' ' + second;
        if (!known.leaf || known.form !== 'number') {
            working += ' = ' + (knownSide === 'right' ? first + ' ' + op + ' ' + k : k + ' ' + op + ' ' + second);
        }
        lines.push(render(unknownSide, hiddenText) + ' = ' + working + ' = ' + next);
        node = unknownSide;
        result = next;
    }
    return lines;
}

function contains(node, target) {
    if (node === target) {
        return true;
    }
    return !node.leaf && (contains(node.left, target) || contains(node.right, target));
}

// ---------- Making a problem ----------

function sheetState(sheet) {
    if (!sheet.expressions) {
        sheet.expressions = { counts: {}, shapes: new Set(), spots: {} };
    }
    return sheet.expressions;
}

// Whether working left to right can go wrong: a + or - with an x or : right after it,
// as in 3 + 4 x 5. (Other x and : need no brackets on the right of + and -.)
function hasTrap(node) {
    if (node.leaf) {
        return false;
    }
    if (!isProduct(node.op) && !node.right.leaf && isProduct(node.right.op)) {
        return true;
    }
    return hasTrap(node.left) || hasTrap(node.right);
}

// A + or - with an x or : on its right, around `opCount` operations in all.
function makeTrap(opCount, ctx) {
    const sums = ctx.ops.filter((op) => !isProduct(op));
    const products = ctx.ops.filter(isProduct);
    const { op } = pickBalanced(sums.map((o) => ({ op: o })), ctx);
    const rightCount = randomInt(1, opCount - 1);
    return {
        op,
        left: makePlain(opCount - 1 - rightCount, plainChildOps(op, 'left', ctx.ops), ctx),
        right: makePlain(rightCount, products, ctx),
    };
}

function makeShape(settings, level, state, withTrap, attempt) {
    const ops = chainOperations(settings);
    const need = Number(settings.brackets);
    const count = fixedOperationCount(settings);
    const ctx = { ops, counts: Object.assign({}, state.counts), calls: 0 };
    let shape;
    if (need === 0) {
        const opCount = count ?? randomInt(level.plainOps[0], level.plainOps[1]);
        shape = withTrap ? makeTrap(opCount, ctx) : makePlain(opCount, ops, ctx);
    } else {
        // Brackets nested `need` deep take need + 1 operations; `extra` are the others.
        let extra = randomInt(level.extraOps[0], level.extraOps[1]);
        if (count !== null) {
            extra = count - need - 1;
        } else if (withTrap) {
            // The trap needs at least one more.
            extra = Math.max(extra, 1);
        }
        shape = makeBracketed(need, extra, ops, ctx);
    }
    if (shape === null || shape.leaf || markBrackets(shape) !== need) {
        return null;
    }
    // makeBracketed sometimes adds an operation, when only that makes the brackets matter.
    if (count !== null && countOps(shape) !== count) {
        return null;
    }
    if (withTrap && !hasTrap(shape)) {
        // Rarely needed: after many tries, add the trap in front, as in 7 + 2 x (...),
        // unless that would make one operation too many.
        if (attempt < 100 || !isProduct(shape.op) || count !== null) {
            return null;
        }
        const op = pickBalanced(ops.filter((o) => !isProduct(o)).map((o) => ({ op: o })), ctx).op;
        shape = { op, left: LEAF, right: shape };
        markBrackets(shape);
    }
    return { shape, counts: ctx.counts, signature: render(shape, () => 'n') };
}

// Picks the number to hide for an equation: deeper for harder ones (more steps to undo),
// and in a spot (which operation, which side) used least so far on the sheet.
function pickHidden(tree, difficulty, state) {
    const spots = leaves(tree).filter((spot) => spot.node.form === 'number');
    const depths = [...new Set(spots.map((spot) => spot.depth))].sort((a, b) => a - b);
    let wanted = depths[Math.floor((depths.length - 1) / 2)];
    if (difficulty === 'easy') {
        wanted = depths[0];
    } else if (difficulty === 'hard') {
        wanted = depths[depths.length - 1];
    }
    const atDepth = spots.filter((spot) => spot.depth === wanted);
    const key = (spot) => spot.parentOp + spot.side;
    const used = (spot) => state.spots[key(spot)] || 0;
    const least = Math.min(...atDepth.map(used));
    const spot = pickOne(atDepth.filter((s) => used(s) === least));
    return Object.assign({ key: key(spot) }, spot);
}

// One problem: { text, answer, steps, difficulty } and, with `withUnknown`, `unknown`.
// The text is at most `maxLength` characters. Null when nothing fits the settings.
export function makeExpressionProblem(settings, sheet, maxLength, withUnknown) {
    const level = LEVELS[settings.difficulty];
    const ops = chainOperations(settings);
    const extras = extraOperations(settings);
    const state = sheetState(sheet);
    const trap = wantsTrap(ops, Number(settings.brackets), fixedOperationCount(settings));

    // A fixed number of operations allows far fewer shapes, and most tries at one fail:
    // more tries, and shapes may repeat sooner.
    const fixed = fixedOperationCount(settings) !== null;
    const attempts = fixed ? 1000 : 400;
    const newShapeAttempts = fixed ? 100 : 200;
    for (let attempt = 0; attempt < attempts; attempt++) {
        const made = makeShape(settings, level, state, trap, attempt);
        if (made === null) {
            continue;
        }
        // A new shape for every problem, unless the settings allow only a few.
        if (state.shapes.has(made.signature) && attempt < newShapeAttempts) {
            continue;
        }
        let tree = null;
        for (let tries = 0; tries < 8 && tree === null; tries++) {
            const ctx = { steps: 0, wantsPowers: extras.includes('^') };
            const shape = copyShape(made.shape);
            tree = assign(shape, randomInt(2, level.maxValue), level.maxValue, level, ctx);
        }
        if (tree === null) {
            continue;
        }
        markBrackets(tree);
        if (trap && leftToRight(tree) === tree.value) {
            continue;
        }
        if (!bracketsAllMatter(tree)) {
            continue;
        }
        let hidden = null;
        if (withUnknown) {
            hidden = pickHidden(tree, settings.difficulty, state);
        }
        if (extras.length > 0 && !addExtras(tree, extras, level, hidden ? hidden.node : null)) {
            continue;
        }

        const opCount = countOps(tree);
        const depth = Number(settings.brackets);
        let text;
        let problem;
        if (withUnknown) {
            text = render(tree, (leaf) => (leaf === hidden.node ? 'a' : numberText(leaf))) + ' = ' + tree.value;
            problem = {
                text, answer: hidden.node.value, unknown: 'a',
                steps: equationSteps(tree, hidden.node),
                difficulty: opCount * 2 + depth * 3 + hidden.depth * 2,
            };
        } else {
            text = render(tree);
            problem = {
                text, answer: tree.value,
                steps: solutionSteps(tree),
                difficulty: opCount * 2 + depth * 3 + String(tree.value).length,
            };
        }
        if (text.length > maxLength) {
            continue;
        }
        state.counts = made.counts;
        state.shapes.add(made.signature);
        if (hidden) {
            state.spots[hidden.key] = (state.spots[hidden.key] || 0) + 1;
        }
        return problem;
    }
    return null;
}
