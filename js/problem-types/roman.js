// Roman numerals, both ways: 47 -> XLVII and XLVII -> 47. Numbers with a
// subtraction pair (IV, IX, XL, XC, CD, CM) are preferred, since those are what
// need practice (up to 39 there are only 8 of them), and none is a single letter.

import { randomInt, pickOne } from '../random.js';

const SYMBOLS = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
];

const LEVELS = {
    easy: { largest: 39 },
    medium: { largest: 399 },
    hard: { largest: 3999 },
};

// The parts of the numeral, largest first: 47 -> [[40, 'XL'], [5, 'V'], [1, 'I'], [1, 'I']]
function romanParts(n) {
    const parts = [];
    let rest = n;
    for (const [value, letters] of SYMBOLS) {
        while (rest >= value) {
            parts.push([value, letters]);
            rest -= value;
        }
    }
    return parts;
}

export function toRoman(n) {
    return romanParts(n).map(([, letters]) => letters).join('');
}

// The number split by place value, as taught: 2982 -> [2000, 900, 80, 2]
function placeValues(n) {
    const values = [];
    for (let place = 1000; place >= 1; place = place / 10) {
        const value = Math.floor(n / place) % 10 * place;
        if (value > 0) {
            values.push(value);
        }
    }
    return values;
}

function makeNumber(largest) {
    for (let attempt = 0; attempt < 100; attempt++) {
        const n = randomInt(2, largest);
        const parts = romanParts(n);
        const hasPair = parts.some(([, letters]) => letters.length === 2);
        if (parts.length >= 2 && (hasPair || Math.random() < 0.15)) {
            return n;
        }
    }
    return randomInt(2, largest);
}

export const romanType = {
    id: 'roman',
    name: 'Roman numerals',
    fields: [
        {
            name: 'direction', label: 'Direction', kind: 'choice', default: 'both',
            options: [
                { value: 'to', label: '47 → XLVII', hint: 'write in Roman numerals' },
                { value: 'from', label: 'XLVII → 47', hint: 'read Roman numerals' },
                { value: 'both', label: 'Both', hint: 'mixed' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: 'up to 39: I V X' },
                { value: 'medium', label: 'Medium', hint: 'up to 399: adds L C' },
                { value: 'hard', label: 'Hard', hint: 'up to 3 999: adds D M' },
            ],
        },
    ],

    validate(settings) {
        if (!['to', 'from', 'both'].includes(settings.direction)) {
            return 'Unknown direction.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return 'Roman numerals (' + settings.difficulty + ')';
    },

    makeProblem(settings) {
        const n = makeNumber(LEVELS[settings.difficulty].largest);
        const roman = toRoman(n);
        const parts = romanParts(n);
        const places = placeValues(n);
        const values = places.join(' + ');
        const letters = places.map(toRoman).join(' + ');
        const direction = settings.direction === 'both' ? pickOne(['to', 'from']) : settings.direction;
        if (direction === 'to') {
            return { text: n + ' in Roman numerals', answer: roman, steps: [n + ' = ' + values + ' = ' + letters], difficulty: parts.length };
        }
        return { text: roman, answer: n, steps: [letters + ' = ' + values + ' = ' + n], difficulty: parts.length };
    },
};
