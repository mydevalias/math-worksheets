// Missing number: one operation with one number hidden, e.g. a + 35 = 82 or 48 : a = 6.
// The step before equations.js, whose problems have at least two operations.
// Every number is at least 2 and divisions are exact.

import { randomInt } from '../random.js';

// Sums: the largest total and the smallest part. Products: the range of each factor;
// `largest` is the largest product.
const LEVELS = {
    easy: { total: 20, part: 2, factors: [[2, 10], [2, 10]], largest: 100 },
    medium: { total: 100, part: 6, factors: [[2, 9], [11, 50]], largest: 100 },
    hard: { total: 1000, part: 25, factors: [[3, 25], [11, 99]], largest: 1000 },
};

// Each form of question, from the two parts p and q and their sum or product `whole`.
// `rank`: how hard it is to undo; a number taken away or divided by is the hardest.
const SUM_FORMS = [
    (p, q, whole) => ({ text: 'a + ' + q + ' = ' + whole, answer: p, step: whole + ' - ' + q, rank: 1 }),
    (p, q, whole) => ({ text: 'a - ' + q + ' = ' + p, answer: whole, step: p + ' + ' + q, rank: 2 }),
    (p, q, whole) => ({ text: q + ' + a = ' + whole, answer: p, step: whole + ' - ' + q, rank: 1 }),
    (p, q, whole) => ({ text: whole + ' - a = ' + q, answer: p, step: whole + ' - ' + q, rank: 3 }),
];
const PRODUCT_FORMS = [
    (p, q, whole) => ({ text: 'a x ' + q + ' = ' + whole, answer: p, step: whole + ' : ' + q, rank: 1 }),
    (p, q, whole) => ({ text: 'a : ' + q + ' = ' + p, answer: whole, step: p + ' x ' + q, rank: 2 }),
    (p, q, whole) => ({ text: q + ' x a = ' + whole, answer: p, step: whole + ' : ' + q, rank: 1 }),
    (p, q, whole) => ({ text: whole + ' : a = ' + q, answer: p, step: whole + ' : ' + q, rank: 3 }),
];

const FORMS = {
    sums: SUM_FORMS,
    products: PRODUCT_FORMS,
    // One of each in turn
    all: SUM_FORMS.flatMap((form, i) => [form, PRODUCT_FORMS[i]]),
};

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
    fields: [
        {
            name: 'operations', label: 'Operations', kind: 'choice', default: 'all',
            options: [
                { value: 'sums', label: '+ -', hint: 'a + 35 = 82' },
                { value: 'products', label: 'x :', hint: '48 : a = 6' },
                { value: 'all', label: '+ - x :', hint: 'all of them' },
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
        if (!FORMS[settings.operations]) {
            return 'Unknown operations.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        const signs = { sums: '+ and -', products: 'x and :', all: 'all operations' }[settings.operations];
        return 'Missing number - ' + signs + ' (' + settings.difficulty + ')';
    },

    makeProblem(settings, sheet) {
        const level = LEVELS[settings.difficulty];
        // The forms take turns, so `a` stands in every place about equally often.
        const forms = FORMS[settings.operations];
        const turn = sheet.nextMissing || 0;
        sheet.nextMissing = turn + 1;
        const form = forms[turn % forms.length];
        const numbers = SUM_FORMS.includes(form) ? makeSum(level) : makeProduct(level);
        const { text, answer, step, rank } = form(...numbers);
        return { text, unknown: 'a', answer, steps: ['a = ' + step + ' = ' + answer], difficulty: rank };
    },
};
