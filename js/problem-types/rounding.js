// Rounding to tens, hundreds or thousands, e.g. 4 768 to the nearest 100 = 4 800.
// The number is never already round, and some are the tricky cases: exactly half
// way (4 750 rounds up) or rounding up into the next place (9 960 -> 10 000).

import { randomInt, pickOne } from '../random.js';

const LEVELS = {
    easy: { digits: [2, 3], places: [10] },
    medium: { digits: [3, 4], places: [10, 100] },
    hard: { digits: [4, 6], places: [100, 1000] },
};

// The digit that decides: for tens it is the ones digit, and so on.
const DECIDING_DIGIT = { 10: 'ones', 100: 'tens', 1000: 'hundreds' };

function roundTo(n, place) {
    return Math.floor((n + place / 2) / place) * place;
}

function makeNumber(digits, place) {
    const low = Math.max(10 ** (digits - 1), place + 1);
    const high = 10 ** digits - 1;
    const kind = Math.random();
    if (kind < 0.2) {
        // Exactly half way: the digit after the place is 5 and the rest are 0.
        return Math.floor(randomInt(low, high) / place) * place + place / 2;
    }
    if (kind < 0.3) {
        // Rounds up into the next place, e.g. 9 960 or 2 997.
        const nextPlace = place * 10;
        const top = Math.floor(randomInt(low, high) / nextPlace) * nextPlace + nextPlace;
        return top - randomInt(1, Math.floor(place / 2) - (place === 10 ? 0 : 1));
    }
    return randomInt(low, high);
}

export const roundingType = {
    id: 'rounding',
    name: 'Rounding',
    fields: [
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: 'to tens, up to 999' },
                { value: 'medium', label: 'Medium', hint: 'to tens or hundreds, up to 9 999' },
                { value: 'hard', label: 'Hard', hint: 'to hundreds or thousands, up to 999 999' },
            ],
        },
    ],

    validate(settings) {
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return 'Rounding (' + settings.difficulty + ')';
    },

    makeProblem(settings) {
        const level = LEVELS[settings.difficulty];
        const place = pickOne(level.places);
        const digits = randomInt(level.digits[0], level.digits[1]);
        let n = 0;
        for (let attempt = 0; attempt < 20 && (n % place === 0 || n >= 10 ** digits); attempt++) {
            n = makeNumber(digits, place);
        }
        if (n % place === 0 || n >= 10 ** digits) {
            return null;
        }
        const answer = roundTo(n, place);
        const digit = Math.floor((n % place) / (place / 10));
        const direction = digit >= 5 ? '5 or more, so round up' : 'less than 5, so round down';
        return {
            text: n + ' to the nearest ' + place,
            answer,
            steps: ['the ' + DECIDING_DIGIT[place] + ' digit is ' + digit + ': ' + direction + ' to ' + answer],
            difficulty: String(n).length + Math.log10(place),
        };
    },
};
