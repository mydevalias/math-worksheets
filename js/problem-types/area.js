// Perimeter and area of rectangles and squares, and the missing side of a rectangle.
// Perimeter and area come on one sheet by default, as they are easily mixed up.
// A rectangle never has equal sides (that is a square, asked as one), and a missing
// side is always a whole number.

import { randomInt, pickOne } from '../random.js';

const ASKS = ['perimeter', 'area', 'side'];

// sides: the range of a side; units: what the sides are measured in.
const LEVELS = {
    easy: { sides: [2, 10], units: ['cm'] },
    medium: { sides: [3, 20], units: ['cm', 'm'] },
    hard: { sides: [6, 50], units: ['cm', 'm'] },
};

function twoSides(level) {
    const a = randomInt(level.sides[0], level.sides[1]);
    let b = randomInt(level.sides[0], level.sides[1]);
    while (b === a) {
        b = randomInt(level.sides[0], level.sides[1]);
    }
    return [Math.max(a, b), Math.min(a, b)];
}

function makePerimeterOrArea(ask, level) {
    const unit = pickOne(level.units);
    // One in four is a square.
    if (Math.random() < 0.25) {
        const side = randomInt(level.sides[0], level.sides[1]);
        if (ask === 'area') {
            return { text: 'area of a square, side ' + side + ' ' + unit, answer: side * side, answerUnit: unit + '²',
                steps: [side + ' x ' + side + ' = ' + side * side + ' ' + unit + '²'], difficulty: side };
        }
        return { text: 'perimeter of a square, side ' + side + ' ' + unit, answer: 4 * side, answerUnit: unit,
            steps: ['4 x ' + side + ' = ' + 4 * side + ' ' + unit], difficulty: side };
    }
    const [a, b] = twoSides(level);
    const sides = a + ' ' + unit + ' x ' + b + ' ' + unit;
    if (ask === 'area') {
        return { text: 'area of a rectangle ' + sides, answer: a * b, answerUnit: unit + '²',
            steps: [a + ' x ' + b + ' = ' + a * b + ' ' + unit + '²'], difficulty: a * b };
    }
    return { text: 'perimeter of a rectangle ' + sides, answer: 2 * (a + b), answerUnit: unit,
        steps: ['2 x (' + a + ' + ' + b + ') = 2 x ' + (a + b) + ' = ' + 2 * (a + b) + ' ' + unit], difficulty: a + b };
}

// The other side of a rectangle, from its area or its perimeter and one side.
function makeSide(level) {
    const unit = pickOne(level.units);
    const [a, b] = twoSides(level);
    if (Math.random() < 0.5) {
        return { text: 'other side of a rectangle, area ' + a * b + ' ' + unit + '², side ' + a + ' ' + unit, answer: b, answerUnit: unit,
            steps: [a * b + ' : ' + a + ' = ' + b + ' ' + unit], difficulty: a * b + 100 };
    }
    const perimeter = 2 * (a + b);
    return { text: 'other side of a rectangle, perimeter ' + perimeter + ' ' + unit + ', side ' + a + ' ' + unit, answer: b, answerUnit: unit,
        steps: [perimeter + ' : 2 = ' + (a + b) + ', ' + (a + b) + ' - ' + a + ' = ' + b + ' ' + unit], difficulty: perimeter + 100 };
}

export const areaType = {
    id: 'area',
    name: 'Perimeter and area',
    oneColumn: true,
    fields: [
        {
            name: 'asks', label: 'Find (pick one or more)', kind: 'multi', default: ['perimeter', 'area'],
            options: [
                { value: 'perimeter', label: 'perimeter', hint: '2 x (7 + 4) = 22 cm' },
                { value: 'area', label: 'area', hint: '7 x 4 = 28 cm²' },
                { value: 'side', label: 'side', hint: 'area 28 cm², side 7 cm: 4 cm' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: 'sides up to 10 cm' },
                { value: 'medium', label: 'Medium', hint: 'sides up to 20, cm and m' },
                { value: 'hard', label: 'Hard', hint: 'sides up to 50, cm and m' },
            ],
        },
    ],

    validate(settings) {
        if (!Array.isArray(settings.asks) || settings.asks.length === 0) {
            return 'Pick at least one thing to find.';
        }
        if (!settings.asks.every((ask) => ASKS.includes(ask))) {
            return 'Unknown thing to find.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return 'Perimeter and area: ' + settings.asks.join(', ') + ' (' + settings.difficulty + ')';
    },

    // The picked things to find take turns.
    makeProblem(settings, sheet) {
        const turn = sheet.nextAsk || 0;
        sheet.nextAsk = turn + 1;
        const ask = settings.asks[turn % settings.asks.length];
        const level = LEVELS[settings.difficulty];
        return ask === 'side' ? makeSide(level) : makePerimeterOrArea(ask, level);
    },
};
