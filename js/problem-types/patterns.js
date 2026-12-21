// Number patterns: find the next number, e.g. 4, 7, 10, 13, 16, a.
// Five numbers are shown, enough for only one simple rule to fit (the tests check it).

import { randomInt } from '../random.js';

const SHOWN = 5;

const LEVELS = {
    easy: ['add', 'subtract'],
    medium: ['addMore', 'double', 'subtractMore', 'halve', 'triple'],
    hard: ['growing', 'upAndDown', 'doubleAndAdd'],
};

// The shown numbers and the next one, each made from the one before it by `next(n, i)`.
function follow(start, next) {
    const numbers = [start];
    for (let i = 0; i < SHOWN; i++) {
        numbers.push(next(numbers[i], i));
    }
    return numbers;
}

function adding(start, step) {
    return { numbers: follow(start, (n) => n + step), rule: 'add ' + step + ' each time', lastStep: '+ ' + step };
}

// Starts high enough to stay above 0.
function subtracting(step, above) {
    const start = SHOWN * step + randomInt(1, above);
    return { numbers: follow(start, (n) => n - step), rule: 'subtract ' + step + ' each time', lastStep: '- ' + step };
}

const RULES = {
    add: () => adding(randomInt(1, 40), randomInt(2, 10)),
    subtract: () => subtracting(randomInt(2, 10), 40),
    addMore: () => adding(randomInt(5, 200), randomInt(11, 40)),
    subtractMore: () => subtracting(randomInt(11, 40), 200),
    double: () => ({ numbers: follow(randomInt(2, 15), (n) => n * 2), rule: 'double each time', lastStep: 'x 2' }),
    triple: () => ({ numbers: follow(randomInt(1, 5), (n) => n * 3), rule: 'multiply by 3 each time', lastStep: 'x 3' }),
    halve: () => ({ numbers: follow(randomInt(2, 15) * 2 ** SHOWN, (n) => n / 2), rule: 'halve each time', lastStep: ': 2' }),
    growing() {
        const first = randomInt(1, 8);
        const growth = randomInt(1, 5);
        const steps = [];
        for (let i = 0; i < SHOWN; i++) {
            steps.push(first + i * growth);
        }
        return {
            numbers: follow(randomInt(1, 30), (n, i) => n + steps[i]),
            rule: 'add ' + steps.slice(0, -1).join(', ') + ', so now ' + steps[SHOWN - 1],
            lastStep: '+ ' + steps[SHOWN - 1],
        };
    },
    upAndDown() {
        const down = randomInt(2, 9);
        const up = down + randomInt(2, 8);
        return {
            numbers: follow(randomInt(10, 40), (n, i) => (i % 2 === 0 ? n + up : n - down)),
            rule: 'add ' + up + ', then subtract ' + down + ', and again',
            lastStep: '+ ' + up,
        };
    },
    doubleAndAdd() {
        const extra = randomInt(1, 5);
        return {
            numbers: follow(randomInt(1, 9), (n) => n * 2 + extra),
            rule: 'double, then add ' + extra,
            lastStep: 'x 2 + ' + extra,
        };
    },
};

export const patternsType = {
    id: 'patterns',
    name: 'Number patterns',
    answerHint: 'Find the rule, then write the next number.',
    fields: [
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: 'add or subtract up to 10' },
                { value: 'medium', label: 'Medium', hint: 'bigger steps, double, half, x 3' },
                { value: 'hard', label: 'Hard', hint: 'the step changes: +2, +4, +6' },
            ],
        },
    ],

    validate(settings) {
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return 'Number patterns (' + settings.difficulty + ')';
    },

    makeProblem(settings, sheet) {
        // The kinds of rule take turns, so a sheet has about as many of each.
        const kinds = LEVELS[settings.difficulty];
        const turn = sheet.nextPattern || 0;
        sheet.nextPattern = turn + 1;
        const { numbers, rule, lastStep } = RULES[kinds[turn % kinds.length]]();
        const shown = numbers.slice(0, SHOWN);
        const answer = numbers[SHOWN];
        return {
            text: shown.join(', ') + ', a',
            unknown: 'a',
            answer,
            steps: [rule + ': ' + shown[SHOWN - 1] + ' ' + lastStep + ' = ' + answer],
            difficulty: Math.max(...numbers),
        };
    },
};
