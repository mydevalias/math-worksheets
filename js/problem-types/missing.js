// Missing number: one operation with one number hidden, e.g. a + 35 = 82 or 48 : a = 6.
// The step before equations.js, whose problems have at least two operations.
// Or the sign hidden instead, e.g. 12 ? 3 = 4: then only one of + - x : may fit, so never 2 ? 2 = 4.
// Every number is at least 2 and divisions are exact.

import { randomInt } from '../random.js';

// Sums: the largest total and the smallest part. Products: the range of each factor;
// `largest` is the largest product.
const LEVELS = {
    easy: { total: 20, part: 2, factors: [[2, 10], [2, 10]], largest: 100 },
    medium: { total: 100, part: 6, factors: [[2, 9], [11, 50]], largest: 100 },
    hard: { total: 1000, part: 25, factors: [[3, 25], [11, 99]], largest: 1000 },
};

// The forms of question for each sign, from the two parts p and q and their sum or
// product `whole`; first with `a` in front, then with `a` after the sign.
// `rank`: how hard it is to undo; a number taken away or divided by is the hardest.
const FORMS = {
    '+': [
        (p, q, whole) => ({ text: 'a + ' + q + ' = ' + whole, answer: p, step: whole + ' - ' + q, rank: 1 }),
        (p, q, whole) => ({ text: q + ' + a = ' + whole, answer: p, step: whole + ' - ' + q, rank: 1 }),
    ],
    '-': [
        (p, q, whole) => ({ text: 'a - ' + q + ' = ' + p, answer: whole, step: p + ' + ' + q, rank: 2 }),
        (p, q, whole) => ({ text: whole + ' - a = ' + q, answer: p, step: whole + ' - ' + q, rank: 3 }),
    ],
    'x': [
        (p, q, whole) => ({ text: 'a x ' + q + ' = ' + whole, answer: p, step: whole + ' : ' + q, rank: 1 }),
        (p, q, whole) => ({ text: q + ' x a = ' + whole, answer: p, step: whole + ' : ' + q, rank: 1 }),
    ],
    ':': [
        (p, q, whole) => ({ text: 'a : ' + q + ' = ' + p, answer: whole, step: p + ' x ' + q, rank: 2 }),
        (p, q, whole) => ({ text: whole + ' : a = ' + q, answer: p, step: whole + ' : ' + q, rank: 3 }),
    ],
};

// What each sign gives for left ? right.
const SIGNS = {
    '+': (left, right) => left + right,
    '-': (left, right) => left - right,
    'x': (left, right) => left * right,
    ':': (left, right) => left / right,
};

// left ? right = result for `operation`, from the two parts p and q and their sum or product.
function signQuestion(operation, [p, q, whole]) {
    if (operation === '+' || operation === 'x') {
        return { left: p, right: q, result: whole };
    }
    return { left: whole, right: q, result: p };
}

function signsThatFit({ left, right, result }) {
    return Object.keys(SIGNS).filter((sign) => SIGNS[sign](left, right) === result);
}

// `used`: the problems already on the sheet. Skipping them here, not in generateTest,
// keeps the turns of the signs, so each comes equally often.
function makeSignProblem(operation, level, used) {
    for (let attempt = 0; attempt < 100; attempt++) {
        const numbers = operation === '+' || operation === '-' ? makeSum(level) : makeProduct(level);
        const question = signQuestion(operation, numbers);
        const { left, right, result } = question;
        const text = left + ' ? ' + right + ' = ' + result;
        if (signsThatFit(question).length !== 1 || (used.has(text) && attempt < 90)) {
            continue;
        }
        used.add(text);
        return {
            text,
            unknown: '?',
            answer: operation,
            steps: [left + ' ' + operation + ' ' + right + ' = ' + result],
            // The signs take turns, so they come equally often; sorting by a random
            // difficulty mixes them, or the answers would go + - x : + - x : down the page.
            difficulty: Math.random(),
        };
    }
    return null;
}

function makeSum(level) {
    const whole = randomInt(Math.max(level.part * 2, Math.floor(level.total / 4)), level.total);
    const p = randomInt(level.part, whole - level.part);
    return [p, whole - p, whole];
}

function makeProduct(level) {
    const [[lowP, highP], [lowQ, highQ]] = level.factors;
    const p = randomInt(lowP, highP);
    const q = randomInt(lowQ, Math.min(highQ, Math.floor(level.largest / p)));
    return Math.random() < 0.5 ? [p, q, p * q] : [q, p, p * q];
}

export const missingType = {
    id: 'missing',
    name: 'Missing number',
    answerHint(settings) {
        return settings.hide === 'sign' ? 'Write the missing sign: + - x or :' : '';
    },
    fields: [
        {
            name: 'hide', label: 'What is missing', kind: 'choice', default: 'number',
            options: [
                { value: 'number', label: 'a + 35 = 82', hint: 'a number' },
                { value: 'sign', label: '12 ? 3 = 4', hint: 'the sign' },
            ],
        },
        {
            name: 'operations', label: 'Operations (pick one or more)', kind: 'multi', default: ['+', '-', 'x', ':'],
            options: [
                { value: '+', label: '+', hint: 'a + 35 = 82' },
                { value: '-', label: '-', hint: '82 - a = 35' },
                { value: 'x', label: 'x', hint: 'a x 6 = 48' },
                { value: ':', label: ':', hint: '48 : a = 6' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: '+ - up to 20, times tables' },
                { value: 'medium', label: 'Medium', hint: 'up to 100' },
                { value: 'hard', label: 'Hard', hint: 'up to 1 000' },
            ],
        },
    ],

    validate(settings) {
        if (settings.operations.length === 0) {
            return 'Pick at least one operation.';
        }
        if (!settings.operations.every((operation) => FORMS[operation])) {
            return 'Unknown operation.';
        }
        if (settings.hide !== undefined && settings.hide !== 'number' && settings.hide !== 'sign') {
            return 'Unknown choice of what is missing.';
        }
        if (settings.hide === 'sign' && settings.operations.length === 1) {
            return 'With only one sign the answer is always the same. Pick two or more operations.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        const name = settings.hide === 'sign' ? 'Missing sign [' : 'Missing number [';
        return name + settings.operations.join(' ') + ']' + ' (' + settings.difficulty + ')';
    },

    makeProblem(settings, sheet) {
        const level = LEVELS[settings.difficulty];
        // The operations take turns, and so do the two places of `a`.
        const { operations } = settings;
        const turn = sheet.nextMissing || 0;
        sheet.nextMissing = turn + 1;
        const operation = operations[turn % operations.length];
        if (settings.hide === 'sign') {
            sheet.signTexts ??= new Set();
            return makeSignProblem(operation, level, sheet.signTexts);
        }
        const form = FORMS[operation][Math.floor(turn / operations.length) % 2];
        const numbers = operation === '+' || operation === '-' ? makeSum(level) : makeProduct(level);
        const { text, answer, step, rank } = form(...numbers);
        return { text, unknown: 'a', answer, steps: ['a = ' + step + ' = ' + answer], difficulty: rank };
    },
};
