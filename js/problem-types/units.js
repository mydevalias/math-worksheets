// Converting units, e.g. 3 m 45 cm = 345 cm, 2 h 15 min = 135 min, 4 000 g = 4 kg.
// Answers are always whole numbers, and the smaller part of a mixed amount is
// always less than one of the bigger unit (45 cm, never 145 cm).

import { randomInt, pickOne } from '../random.js';

// Each unit and how many of the smallest unit it holds, biggest first.
const QUANTITIES = {
    length: [['km', 1000000], ['m', 1000], ['dm', 100], ['cm', 10], ['mm', 1]],
    mass: [['t', 1000000], ['kg', 1000], ['g', 1]],
    capacity: [['l', 1000], ['dl', 100], ['cl', 10], ['ml', 1]],
    time: [['h', 3600], ['min', 60], ['s', 1]],
};

// Which unit pairs each level uses: how far apart they are (1 = neighbours,
// e.g. m and dm; 2 = one between, e.g. m and cm), and the kinds of question.
const LEVELS = {
    easy: { gaps: [1, 2], kinds: ['big-to-small'], largest: 9 },
    medium: { gaps: [1, 2], kinds: ['big-to-small', 'mixed-to-small', 'small-to-big'], largest: 20 },
    hard: { gaps: [1, 2, 3], kinds: ['mixed-to-small', 'small-to-big'], largest: 50 },
};

function unitPairs(units, gaps) {
    const pairs = [];
    for (let i = 0; i < units.length; i++) {
        for (const gap of gaps) {
            if (i + gap < units.length) {
                const [big, bigSize] = units[i];
                const [small, smallSize] = units[i + gap];
                // Over a million is not a sensible exercise, e.g. km to mm.
                if (bigSize / smallSize <= 1000) {
                    pairs.push({ big, small, factor: bigSize / smallSize });
                }
            }
        }
    }
    return pairs;
}

export const unitsType = {
    id: 'units',
    name: 'Converting units',
    fields: [
        {
            name: 'quantity', label: 'Units', kind: 'choice', default: 'mixed',
            options: [
                { value: 'length', label: 'Length', hint: 'km m dm cm mm' },
                { value: 'mass', label: 'Mass', hint: 't kg g' },
                { value: 'capacity', label: 'Capacity', hint: 'l dl cl ml' },
                { value: 'time', label: 'Time', hint: 'h min s' },
                { value: 'mixed', label: 'Mixed', hint: 'all of them' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: '3 m = ? cm' },
                { value: 'medium', label: 'Medium', hint: '3 m 45 cm = ? cm, 4000 g = ? kg' },
                { value: 'hard', label: 'Hard', hint: 'further apart, bigger amounts' },
            ],
        },
    ],

    validate(settings) {
        if (!QUANTITIES[settings.quantity] && settings.quantity !== 'mixed') {
            return 'Unknown units.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        const name = settings.quantity === 'mixed' ? 'all units' : settings.quantity;
        return 'Converting units - ' + name + ' (' + settings.difficulty + ')';
    },

    makeProblem(settings) {
        const level = LEVELS[settings.difficulty];
        const quantity = settings.quantity === 'mixed' ? pickOne(Object.keys(QUANTITIES)) : settings.quantity;
        const { big, small, factor } = pickOne(unitPairs(QUANTITIES[quantity], level.gaps));
        const kind = pickOne(level.kinds);
        const whole = randomInt(2, level.largest);

        if (kind === 'big-to-small') {
            return {
                text: whole + ' ' + big, answerUnit: small, answer: whole * factor,
                steps: [whole + ' x ' + factor + ' = ' + whole * factor + ' ' + small],
                difficulty: 1 + Math.log10(factor),
            };
        }
        if (kind === 'small-to-big') {
            return {
                text: whole * factor + ' ' + small, answerUnit: big, answer: whole,
                steps: [whole * factor + ' : ' + factor + ' = ' + whole + ' ' + big],
                difficulty: 2 + Math.log10(factor),
            };
        }
        const part = randomInt(1, factor - 1);
        const total = whole * factor + part;
        return {
            text: whole + ' ' + big + ' ' + part + ' ' + small, answerUnit: small, answer: total,
            steps: [whole + ' ' + big + ' = ' + whole * factor + ' ' + small + ', and ' + whole * factor + ' + ' + part + ' = ' + total + ' ' + small],
            difficulty: 3 + Math.log10(factor),
        };
    },
};
