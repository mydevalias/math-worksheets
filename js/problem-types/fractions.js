// A fraction of a number, e.g. 3/4 of 20 = 15. The answer is always a whole
// number, the fraction is in its simplest form (never 2/4), and less than 1.

import { randomInt } from '../random.js';

const LEVELS = {
    easy: { denominators: [2, 10], unitOnly: true, largestWhole: 10 },
    medium: { denominators: [2, 10], unitOnly: false, largestWhole: 10 },
    hard: { denominators: [3, 12], unitOnly: false, largestWhole: 50 },
};

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

export const fractionsType = {
    id: 'fractions',
    name: 'Fraction of a number',
    fields: [
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: '1/4 of 20' },
                { value: 'medium', label: 'Medium', hint: '3/4 of 20' },
                { value: 'hard', label: 'Hard', hint: '5/12 of 360' },
            ],
        },
    ],

    validate(settings) {
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return 'Fraction of a number (' + settings.difficulty + ')';
    },

    makeProblem(settings) {
        const level = LEVELS[settings.difficulty];
        const denominator = randomInt(level.denominators[0], level.denominators[1]);
        let numerator = 1;
        // Beyond easy, 1/n only for halves: 3/4 of 20 is the point.
        if (!level.unitOnly && denominator > 2) {
            numerator = randomInt(2, denominator - 1);
            while (gcd(numerator, denominator) !== 1) {
                numerator = randomInt(2, denominator - 1);
            }
        }
        // The number is a multiple of the denominator, so one part is a whole number.
        const onePart = randomInt(2, level.largestWhole);
        const whole = onePart * denominator;
        const answer = onePart * numerator;
        const steps = [whole + ' : ' + denominator + ' = ' + onePart];
        if (numerator > 1) {
            steps[0] += ', and ' + onePart + ' x ' + numerator + ' = ' + answer;
        }
        return {
            text: numerator + '/' + denominator + ' of ' + whole,
            answer,
            steps,
            difficulty: whole + numerator,
        };
    },
};
