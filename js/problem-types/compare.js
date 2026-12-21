// Compare two sides with <, > or =, e.g. 7 x 8 ? 72 - 15. The sides are at most 3 apart (on
// easy: the same digits in other places), so the answer cannot be guessed at a glance,
// and <, > and = come up about equally often.

import { randomInt, pickOne, shuffle } from '../random.js';

const SIGNS = ['<', '>', '='];
const DIFFICULTIES = ['easy', 'medium', 'hard'];

function numberSide(value) {
    return { text: String(value), value };
}

// A sum or difference with the given value.
function sumSide(value) {
    if (Math.random() < 0.5) {
        const part = randomInt(2, value - 2);
        return { text: part + ' + ' + (value - part), value };
    }
    const taken = randomInt(5, 60);
    return { text: (value + taken) + ' - ' + taken, value };
}

// A product or an exact division; medium stays in the times tables.
function productSide(difficulty) {
    const small = randomInt(3, 9);
    const other = difficulty === 'medium' ? randomInt(4, 10) : randomInt(11, 30);
    if (Math.random() < 0.5) {
        return { text: small + ' x ' + other, value: small * other };
    }
    return { text: small * other + ' : ' + small, value: other };
}

// 400 + 5 against 450, 405 or 415: the same digits in other places.
function placeValueSides(sign) {
    const [h, d] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2);
    const hundreds = h * 100;
    if (sign === '=') {
        const part = pickOne([d, d * 10]);
        return [{ text: hundreds + ' + ' + part, value: hundreds + part }, numberSide(hundreds + part)];
    }
    const [low, high] = [hundreds + d, hundreds + d * 10];
    return sign === '<'
        ? [{ text: hundreds + ' + ' + d, value: low }, numberSide(high)]
        : [{ text: hundreds + ' + ' + d * 10, value: high }, numberSide(low)];
}

// 3 482 and 3 842: two neighbouring digits swapped. Never equal.
function swappedDigits() {
    const digits = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, randomInt(3, 4));
    const at = randomInt(0, digits.length - 2);
    const swapped = digits.slice();
    swapped[at] = digits[at + 1];
    swapped[at + 1] = digits[at];
    return [numberSide(Number(digits.join(''))), numberSide(Number(swapped.join('')))];
}

function makeSides(difficulty, sign) {
    if (difficulty === 'easy') {
        return sign === '=' || Math.random() < 0.5 ? placeValueSides(sign) : swappedDigits();
    }
    const first = productSide(difficulty);
    const gap = randomInt(1, 3);
    const value = first.value + { '<': gap, '>': -gap, '=': 0 }[sign];
    // Medium also has sums against a number; a sum needs at least 4 to split.
    if (difficulty === 'medium') {
        return Math.random() < 0.5 || value < 4
            ? [first, numberSide(value)]
            : [sumSide(value), numberSide(first.value)];
    }
    return [first, sumSide(value)];
}

function signBetween(left, right) {
    if (left.value === right.value) {
        return '=';
    }
    return left.value < right.value ? '<' : '>';
}

// "7 x 8 = 56 and 72 - 15 = 57, so 56 < 57"; a side that is just a number needs no working.
function working(left, right, sign) {
    const parts = [left, right].filter((side) => side.text !== String(side.value));
    const values = left.value + ' ' + sign + ' ' + right.value;
    if (parts.length === 0) {
        return values;
    }
    return parts.map((side) => side.text + ' = ' + side.value).join(' and ') + ', so ' + values;
}

export const compareType = {
    id: 'compare',
    name: 'Compare (< > =)',
    answerHint: 'Write < or > or = for the question mark.',
    fields: [
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: '3482 ? 3842, 400 + 5 ? 450' },
                { value: 'medium', label: 'Medium', hint: '6 x 7 ? 44' },
                { value: 'hard', label: 'Hard', hint: '4 x 18 ? 95 - 22' },
            ],
        },
    ],

    validate(settings) {
        return DIFFICULTIES.includes(settings.difficulty) ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return 'Compare (' + settings.difficulty + ')';
    },

    makeProblem(settings, sheet) {
        // Signs come in shuffled groups of three, so none can be guessed from the last ones.
        if (!sheet.nextSigns || sheet.nextSigns.length === 0) {
            sheet.nextSigns = shuffle(SIGNS);
        }
        const wanted = sheet.nextSigns.pop();
        const sides = makeSides(settings.difficulty, wanted);
        // Either side may come first; that can turn < into >.
        const [left, right] = Math.random() < 0.5 ? sides : [sides[1], sides[0]];
        const sign = signBetween(left, right);
        return {
            text: left.text + ' ? ' + right.text,
            unknown: '?',
            answer: sign,
            steps: [working(left, right, sign)],
            difficulty: Math.max(left.value, right.value),
        };
    },
};
