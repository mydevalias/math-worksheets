// Negative numbers: 4 - 9 = -5, -7 + 12 = 5, 5 - (-3) = 8, -3 x 4 = -12, -12 : (-3) = 4.
// Every problem has a negative number in it or as its answer (or it is plain arithmetic),
// no number is 0, there is no x 1 or : 1 (nor x -1), and divisions are exact.
// A negative number after a sign is written in brackets, as in 5 - (-3).
// The answer box gets a keyboard with a minus on every problem, so it gives nothing away.

import { randomInt } from '../random.js';

const OPERATIONS = ['+', '-', 'x', ':'];

// largest: for + and -; factor: for x and :.
const LEVELS = {
    easy: { largest: 20, factor: 10 },
    medium: { largest: 100, factor: 12 },
    hard: { largest: 1000, factor: 25 },
};

function nonZero(largest, smallest = 1) {
    let n = randomInt(-largest, largest);
    while (Math.abs(n) < smallest) {
        n = randomInt(-largest, largest);
    }
    return n;
}

// -3 first stays -3; after a sign it is (-3).
function operand(n, first) {
    return n < 0 && !first ? '(' + n + ')' : String(n);
}

function signOf(n) {
    return n < 0 ? '(-)' : '(+)';
}

function makeNegative(op, level) {
    for (let attempt = 0; attempt < 200; attempt++) {
        let a;
        let b;
        let result;
        if (op === '+' || op === '-') {
            [a, b] = [nonZero(level.largest), nonZero(level.largest)];
            result = op === '+' ? a + b : a - b;
        } else {
            const [x, y] = [nonZero(level.factor, 2), nonZero(level.factor, 2)];
            if (op === 'x') {
                [a, b, result] = [x, y, x * y];
            } else {
                [a, b, result] = [x * y, y, x];
            }
        }
        if (result === 0 || (a > 0 && b > 0 && result > 0)) {
            continue;
        }
        const text = operand(a, true) + ' ' + op + ' ' + operand(b, false);
        let steps;
        if (op === '-' && b < 0) {
            // Taking away a negative is adding: 5 - (-3) = 5 + 3
            steps = [text + ' = ' + a + ' + ' + -b + ' = ' + result];
        } else if (op === '+' && b < 0) {
            steps = [text + ' = ' + a + ' - ' + -b + ' = ' + result];
        } else if (op === 'x' || op === ':') {
            // (-) x (+) = (-), then the numbers without their signs.
            steps = [signOf(a) + ' ' + op + ' ' + signOf(b) + ' = ' + signOf(result) + ', ' +
                Math.abs(a) + ' ' + op + ' ' + Math.abs(b) + ' = ' + Math.abs(result) + ' → ' + result];
        } else {
            steps = [text + ' = ' + result];
        }
        return { text, answer: result, steps, difficulty: Math.abs(a) + Math.abs(b) };
    }
    return null;
}

export const negativesType = {
    id: 'negatives',
    name: 'Negative numbers',
    signedAnswers: true,
    fields: [
        {
            name: 'operations', label: 'Operations (pick one or more)', kind: 'multi', default: ['+', '-'],
            options: [
                { value: '+', label: '+', hint: '-7 + 12 = 5' },
                { value: '-', label: '-', hint: '5 - (-3) = 8' },
                { value: 'x', label: 'x', hint: '-3 x 4 = -12' },
                { value: ':', label: ':', hint: '-12 : (-3) = 4' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: '-20 to 20, times tables' },
                { value: 'medium', label: 'Medium', hint: '-100 to 100' },
                { value: 'hard', label: 'Hard', hint: '-1000 to 1000' },
            ],
        },
    ],

    validate(settings) {
        if (!Array.isArray(settings.operations) || settings.operations.length === 0) {
            return 'Pick at least one operation.';
        }
        if (!settings.operations.every((op) => OPERATIONS.includes(op))) {
            return 'Unknown operation.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return 'Negative numbers [' + settings.operations.join(' ') + '] (' + settings.difficulty + ')';
    },

    // The picked operations take turns; repeats are skipped here, so the turns hold.
    makeProblem(settings, sheet) {
        const turn = sheet.nextNegative || 0;
        sheet.nextNegative = turn + 1;
        const op = settings.operations[turn % settings.operations.length];
        sheet.negativesUsed ??= new Set();
        let problem = null;
        for (let attempt = 0; attempt < 30; attempt++) {
            problem = makeNegative(op, LEVELS[settings.difficulty]);
            if (problem === null || !sheet.negativesUsed.has(problem.text)) {
                break;
            }
        }
        if (problem !== null) {
            sheet.negativesUsed.add(problem.text);
        }
        return problem;
    },
};
