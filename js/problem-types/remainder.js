// Division with a remainder, e.g. 47 : 5 = 9 r 2. The remainder is never 0
// (that would be plain division), and the result is at least 2.

import { randomInt } from '../random.js';

const LEVELS = {
    easy: { divisors: [2, 9], quotients: [2, 9] },
    medium: { divisors: [2, 9], quotients: [11, 111] },
    hard: { divisors: [11, 99], quotients: [11, 99] },
};

export const remainderType = {
    id: 'remainder',
    name: 'Division with remainder',
    answerHint: 'Write the answer as: result r remainder, e.g. 9 r 2',
    fields: [
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: 'times tables: 47 : 5' },
                { value: 'medium', label: 'Medium', hint: 'up to 3 digits : 1 digit' },
                { value: 'hard', label: 'Hard', hint: 'up to 4 digits : 2 digits' },
            ],
        },
    ],

    validate(settings) {
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return 'Division with remainder (' + settings.difficulty + ')';
    },

    makeProblem(settings) {
        const level = LEVELS[settings.difficulty];
        let divisor = randomInt(level.divisors[0], level.divisors[1]);
        // Two-digit divisors that end in 0 are just one-digit division in disguise.
        while (divisor % 10 === 0) {
            divisor = randomInt(level.divisors[0], level.divisors[1]);
        }
        const quotient = randomInt(level.quotients[0], level.quotients[1]);
        const remainder = randomInt(1, divisor - 1);
        const dividend = quotient * divisor + remainder;
        return {
            text: dividend + ' : ' + divisor,
            answer: quotient + ' r ' + remainder,
            steps: [quotient + ' x ' + divisor + ' = ' + quotient * divisor + ', and ' + dividend + ' - ' +
                quotient * divisor + ' = ' + remainder + ' (less than ' + divisor + ')'],
            difficulty: dividend,
        };
    },
};
