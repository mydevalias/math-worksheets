// Order of operations with brackets, e.g. {[(12 + 8) : 4 + 3] x 2 - 5} : 3
//
// Every expression is built so that the answer and every step on the way are
// whole numbers that are not negative: divisions are exact and a subtraction
// never takes away more than is there. Squares, cubes and roots (7², 3³, √49)
// can stand in for a number; a root is always of a perfect square.

import { randomInt, pickOne } from '../random.js';

const ALL_OPERATIONS = ['+', '-', 'x', ':'];
const EXTRAS = ['^', '√'];

// Innermost first: ( ) inside [ ] inside { }
const BRACKETS = [['(', ')'], ['[', ']'], ['{', '}']];

const BRACKET_LABELS = ['No brackets', '( )', '( ) [ ]', '( ) [ ] { }'];

// So that one problem with its number and answer blank fits on one 80-character line.
const MAX_TEXT_LENGTH = 60;

// maxBase: largest number squared or under a root; maxCubeBase: largest number cubed
const LEVELS = {
    easy: { maxNumber: 20, maxFactor: 5, minOperations: 1, maxOperations: 2, maxValue: 100, maxBase: 10, maxCubeBase: 3 },
    medium: { maxNumber: 100, maxFactor: 9, minOperations: 2, maxOperations: 2, maxValue: 1000, maxBase: 15, maxCubeBase: 5 },
    hard: { maxNumber: 500, maxFactor: 12, minOperations: 2, maxOperations: 3, maxValue: 10000, maxBase: 20, maxCubeBase: 9 },
};

// How often a number is swapped for a square, cube or root when those are picked.
const EXTRA_CHANCE = 0.4;

function divisorsBetween(value, smallestDivisor, largestDivisor) {
    const divisors = [];
    for (let d = smallestDivisor; d <= largestDivisor; d++) {
        if (value % d === 0) {
            divisors.push(d);
        }
    }
    return divisors;
}

function countDivisionsAfter(operators, slot) {
    let count = 0;
    while (operators[slot + count] === ':') {
        count++;
    }
    return count;
}

// A plain number for the operand at position `slot` of a chain, or null when
// none fits. `valueSoFar` is what the chain is worth before this operand.
function makeNumber(operators, slot, level, valueSoFar) {
    const before = slot > 0 ? operators[slot - 1] : null;
    const after = slot < operators.length ? operators[slot] : null;

    if (before === 'x') {
        return randomInt(2, level.maxFactor);
    }
    const divisionsAfter = countDivisionsAfter(operators, slot);
    if (divisionsAfter > 0) {
        // Built from small factors, so each division that follows can be exact.
        let product = 1;
        for (let i = 0; i < divisionsAfter; i++) {
            product = product * randomInt(2, level.maxFactor);
        }
        const largestMultiplier = Math.max(1, Math.floor(level.maxNumber / product));
        return product * randomInt(1, largestMultiplier);
    }
    if (before === '-' && after !== 'x') {
        // Never take away more than there is.
        const largest = Math.min(level.maxNumber, valueSoFar);
        if (largest < 1) {
            return null;
        }
        return randomInt(1, largest);
    }
    return randomInt(1, level.maxNumber);
}

function makeExtra(extras, level) {
    if (pickOne(extras) === '√') {
        const root = randomInt(2, level.maxBase);
        return { text: '√' + root * root, value: root };
    }
    if (Math.random() < 0.3) {
        const base = randomInt(2, level.maxCubeBase);
        return { text: base + '³', value: base ** 3 };
    }
    const base = randomInt(2, level.maxBase);
    return { text: base + '²', value: base * base };
}

// Builds one chain like "a + b x c - d" where, when bracketDepth > 0, one of the
// operands is itself a chain in brackets. Returns { text, value } or null when
// the random choices did not work out (the caller then tries again).
function makeChain(bracketDepth, operations, extras, level) {
    const operationCount = randomInt(level.minOperations, level.maxOperations);
    const operators = [];
    for (let i = 0; i < operationCount; i++) {
        operators.push(pickOne(operations));
    }

    // The bracket group may not be a divisor: we pick divisors to fit the number before them.
    let groupSlot = -1;
    if (bracketDepth > 0) {
        const allowedSlots = [];
        for (let slot = 0; slot <= operationCount; slot++) {
            if (slot === 0 || operators[slot - 1] !== ':') {
                allowedSlots.push(slot);
            }
        }
        if (allowedSlots.length === 0) {
            return null;
        }
        groupSlot = pickOne(allowedSlots);
    }

    // Whether a bracket group's value works in this slot. Checking here and retrying
    // just the group is much quicker than throwing the whole expression away.
    function groupFits(slot, value, valueSoFar) {
        if (value === 0) {
            return false;
        }
        const before = slot > 0 ? operators[slot - 1] : null;
        const after = slot < operators.length ? operators[slot] : null;
        if (before === '-' && after !== 'x' && value > valueSoFar) {
            return false;
        }
        if (after === ':' && divisorsBetween(value, 2, level.maxFactor).length === 0) {
            return false;
        }
        return true;
    }

    function makeOperand(slot, valueSoFar) {
        if (slot !== groupSlot) {
            if (extras.length > 0 && Math.random() < EXTRA_CHANCE) {
                for (let attempt = 0; attempt < 10; attempt++) {
                    const extra = makeExtra(extras, level);
                    if (groupFits(slot, extra.value, valueSoFar)) {
                        return extra;
                    }
                }
            }
            const n = makeNumber(operators, slot, level, valueSoFar);
            if (n === null) {
                return null;
            }
            return { text: String(n), value: n };
        }
        for (let attempt = 0; attempt < 30; attempt++) {
            const inner = makeChain(bracketDepth - 1, operations, extras, level);
            if (inner !== null && groupFits(slot, inner.value, valueSoFar)) {
                const [open, close] = BRACKETS[bracketDepth - 1];
                return { text: open + inner.text + close, value: inner.value };
            }
        }
        return null;
    }

    // Evaluate as we build: `sum` holds the finished + and - terms, `term` the
    // x and : part being worked on, `termSign` whether that term is added or taken away.
    const first = makeOperand(0, 0);
    if (first === null) {
        return null;
    }
    const parts = [first.text];
    let sum = 0;
    let term = first.value;
    let termSign = 1;

    for (let i = 0; i < operationCount; i++) {
        const operator = operators[i];
        const slot = i + 1;

        if (operator === ':') {
            const divisors = divisorsBetween(term, 2, level.maxFactor);
            if (divisors.length === 0) {
                return null;
            }
            const divisor = pickOne(divisors);
            term = term / divisor;
            parts.push(':', String(divisor));
            continue;
        }

        const operand = makeOperand(slot, sum + termSign * term);
        if (operand === null) {
            return null;
        }

        if (operator === 'x') {
            term = term * operand.value;
        } else {
            sum = sum + termSign * term;
            if (sum < 0) {
                return null;
            }
            term = operand.value;
            termSign = operator === '+' ? 1 : -1;
        }
        if (term > level.maxValue || sum > level.maxValue) {
            return null;
        }
        parts.push(operator, operand.text);
    }

    const value = sum + termSign * term;
    if (value < 0 || value > level.maxValue) {
        return null;
    }
    return { text: parts.join(' '), value: value };
}

// The settings shared with equations.js.
export const EXPRESSION_FIELDS = [
    {
        name: 'operations', label: 'Operations (pick one or more)', kind: 'multi', default: ['+', '-', 'x', ':'],
        options: [
            { value: '+', label: '+', hint: 'Addition' },
            { value: '-', label: '-', hint: 'Subtraction' },
            { value: 'x', label: 'x', hint: 'Multiplication' },
            { value: ':', label: ':', hint: 'Division' },
            { value: '^', label: 'n² n³', hint: 'Squares and cubes' },
            { value: '√', label: '√', hint: 'Square roots' },
        ],
    },
    {
        name: 'brackets', label: 'Brackets', kind: 'choice', default: '1',
        options: [
            { value: '0', label: 'None', hint: 'order of operations only' },
            { value: '1', label: '( )', hint: 'round' },
            { value: '2', label: '( ) [ ]', hint: 'round and square' },
            { value: '3', label: '( ) [ ] { }', hint: 'round, square and curly' },
        ],
    },
    {
        name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
        options: [
            { value: 'easy', label: 'Easy', hint: 'numbers up to 20, results up to 100' },
            { value: 'medium', label: 'Medium', hint: 'numbers up to 100, results up to 1 000' },
            { value: 'hard', label: 'Hard', hint: 'numbers up to 500, results up to 10 000' },
        ],
    },
];

function chainOperations(settings) {
    return settings.operations.filter((operation) => ALL_OPERATIONS.includes(operation));
}

function extraOperations(settings) {
    return settings.operations.filter((operation) => EXTRAS.includes(operation));
}

export function validateExpression(settings) {
    if (!Array.isArray(settings.operations) || settings.operations.length === 0) {
        return 'Pick at least one operation.';
    }
    for (const operation of settings.operations) {
        if (!ALL_OPERATIONS.includes(operation) && !EXTRAS.includes(operation)) {
            return 'Unknown operation: ' + operation;
        }
    }
    const operations = chainOperations(settings);
    if (operations.length === 0) {
        return 'Pick at least one of + - x : as well.';
    }
    if (!BRACKET_LABELS[Number(settings.brackets)]) {
        return 'Unknown bracket choice.';
    }
    // Each bracket level divides again, so the starting numbers would have to be huge.
    const onlyDivision = operations.length === 1 && operations[0] === ':';
    if (onlyDivision && Number(settings.brackets) > 1) {
        return 'Division on its own works with no brackets or ( ) only. Add another operation for [ ] and { }.';
    }
    if (!LEVELS[settings.difficulty]) {
        return 'Unknown difficulty.';
    }
    return '';
}

export function expressionTitle(settings) {
    return BRACKET_LABELS[Number(settings.brackets)] + ' - ' + settings.operations.join(' ') +
        ' (' + settings.difficulty + ')';
}

// { text, value } no longer than maxLength, with a square, cube or root in it when
// those are picked; null when none could be made.
export function makeExpression(settings, maxLength) {
    const level = LEVELS[settings.difficulty];
    const bracketDepth = Number(settings.brackets);
    const operations = chainOperations(settings);
    const extras = extraOperations(settings);
    for (let attempt = 0; attempt < 5000; attempt++) {
        const chain = makeChain(bracketDepth, operations, extras, level);
        if (chain === null || chain.text.length > maxLength) {
            continue;
        }
        if (extras.length > 0 && !/[²³√]/.test(chain.text)) {
            continue;
        }
        return chain;
    }
    return null;
}

export const expressionsType = {
    id: 'expressions',
    name: 'Order of operations with brackets',
    fields: EXPRESSION_FIELDS,

    validate: validateExpression,

    title(settings) {
        return 'Order of operations - ' + expressionTitle(settings);
    },

    makeProblem(settings) {
        const chain = makeExpression(settings, MAX_TEXT_LENGTH);
        if (chain === null) {
            return null;
        }
        return { text: chain.text, answer: chain.value };
    },
};
