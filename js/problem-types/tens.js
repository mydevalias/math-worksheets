// Times and divided by 10, 100 and 1000: 47 x 100 = 4700, 3500 : 10 = 350.
// Divisions are always exact. Beyond easy many numbers have a 0 inside or at the end
// (305 x 100, 40600 : 100 = 406), which is where children slip. Every picked sign and
// power of ten take turns.

import { randomInt } from '../random.js';

const POWERS = ['10', '100', '1000'];

// The other number: its largest value, and how often it has a 0 inside or at the end.
const LEVELS = {
    easy: { largest: 99, zeroChance: 0.2 },
    medium: { largest: 999, zeroChance: 0.4 },
    hard: { largest: 9999, zeroChance: 0.5 },
};

// A number from 2 to `largest`; with `zero`, one with a 0 after its first digit (305, 470).
function makeNumber(level, zero) {
    for (let attempt = 0; attempt < 100; attempt++) {
        const n = randomInt(2, level.largest);
        const hasZero = String(n).slice(1).includes('0');
        if (hasZero === zero) {
            return n;
        }
    }
    return randomInt(2, level.largest);
}

function zerosText(count, add) {
    const what = count === 1 ? 'zero' : 'zeros';
    return (add ? 'add ' : 'take away ') + count + ' ' + what;
}

function makeTensProblem(op, power, level) {
    const zeros = String(power).length - 1;
    const n = makeNumber(level, Math.random() < level.zeroChance);
    if (op === 'x') {
        return {
            text: n + ' x ' + power,
            answer: n * power,
            steps: [n + ' x ' + power + ': ' + zerosText(zeros, true) + ' = ' + n * power],
            difficulty: String(n * power).length,
        };
    }
    return {
        text: n * power + ' : ' + power,
        answer: n,
        steps: [n * power + ' : ' + power + ': ' + zerosText(zeros, false) + ' = ' + n],
        difficulty: String(n * power).length,
    };
}

export const tensType = {
    id: 'tens',
    name: 'Times and divided by 10, 100, 1000',
    fields: [
        {
            name: 'operations', label: 'Operations (pick one or more)', kind: 'multi', default: ['x', ':'],
            options: [
                { value: 'x', label: 'x', hint: '47 x 100 = 4700' },
                { value: ':', label: ':', hint: '3500 : 10 = 350' },
            ],
        },
        {
            name: 'powers', label: 'By (pick one or more)', kind: 'multi', default: ['10', '100'],
            options: POWERS.map((power) => ({ value: power, label: power, hint: '' })),
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: 'numbers up to 99' },
                { value: 'medium', label: 'Medium', hint: 'numbers up to 999, some with 0' },
                { value: 'hard', label: 'Hard', hint: 'numbers up to 9999, many with 0' },
            ],
        },
    ],

    validate(settings) {
        if (!Array.isArray(settings.operations) || settings.operations.length === 0) {
            return 'Pick at least one operation.';
        }
        if (!settings.operations.every((op) => op === 'x' || op === ':')) {
            return 'Unknown operation.';
        }
        if (!Array.isArray(settings.powers) || settings.powers.length === 0) {
            return 'Pick at least one of 10, 100, 1000.';
        }
        if (!settings.powers.every((power) => POWERS.includes(power))) {
            return 'Unknown number to multiply by.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return 'x and : by ' + settings.powers.join(', ') + ' [' + settings.operations.join(' ') + '] (' + settings.difficulty + ')';
    },

    // Every sign with every power in turn; repeats skipped here, so the turns hold.
    makeProblem(settings, sheet) {
        const pairs = settings.operations.flatMap((op) => settings.powers.map((power) => [op, Number(power)]));
        const turn = sheet.nextTens || 0;
        sheet.nextTens = turn + 1;
        const [op, power] = pairs[turn % pairs.length];
        sheet.tensUsed ??= new Set();
        let problem = makeTensProblem(op, power, LEVELS[settings.difficulty]);
        for (let attempt = 0; attempt < 30 && sheet.tensUsed.has(problem.text); attempt++) {
            problem = makeTensProblem(op, power, LEVELS[settings.difficulty]);
        }
        sheet.tensUsed.add(problem.text);
        return problem;
    },
};
