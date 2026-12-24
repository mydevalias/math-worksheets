// Fractions, three tasks:
// - of a number, e.g. 3/4 of 20 = 15. The answer is always a whole number, the fraction
//   is in its simplest form (never 2/4), and less than 1.
// - simplify, e.g. 12/18 = 2/3. Never already in simplest form, and never a whole number.
// - add and subtract, e.g. 1/3 + 1/6 = 1/2. Every fraction given is in simplest form and
//   less than 1, and so is the answer, which is more than 0. Easy has one denominator
//   (and needs no simplifying), medium one denominator a multiple of the other, hard neither.

import { randomInt } from '../random.js';

const LEVELS = {
    easy: { denominators: [2, 10], unitOnly: true, largestWhole: 10 },
    medium: { denominators: [2, 10], unitOnly: false, largestWhole: 10 },
    hard: { denominators: [3, 12], unitOnly: false, largestWhole: 50 },
};

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

// ---------- Fraction of a number ----------

function makeFractionOf(settings) {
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
}

// ---------- Simplify ----------

// factor: what the fraction is simplified by; denominator: of the simplest form.
const SIMPLIFY_LEVELS = {
    easy: { factor: [2, 5], denominator: [3, 6] },
    medium: { factor: [2, 9], denominator: [3, 10] },
    hard: { factor: [4, 12], denominator: [5, 12] },
};

function makeSimplify(settings) {
    const level = SIMPLIFY_LEVELS[settings.difficulty];
    const denominator = randomInt(level.denominator[0], level.denominator[1]);
    let numerator = randomInt(1, denominator - 1);
    while (gcd(numerator, denominator) !== 1) {
        numerator = randomInt(1, denominator - 1);
    }
    const factor = randomInt(level.factor[0], level.factor[1]);
    const big = numerator * factor + '/' + denominator * factor;
    const small = numerator + '/' + denominator;
    return {
        text: big,
        answer: small,
        steps: [numerator * factor + ' : ' + factor + ' = ' + numerator + ', ' + denominator * factor + ' : ' + factor + ' = ' + denominator],
        difficulty: denominator * factor,
    };
}

// ---------- Add and subtract ----------

// denominators: the range; lcm: the largest common denominator.
const ADD_LEVELS = {
    easy: { denominators: [3, 12], lcm: 12 },
    medium: { denominators: [2, 10], lcm: 30 },
    hard: { denominators: [3, 10], lcm: 60 },
};

// A fraction n/d in simplest form, less than 1.
function simplestFraction(d) {
    let n = randomInt(1, d - 1);
    while (gcd(n, d) !== 1) {
        n = randomInt(1, d - 1);
    }
    return n;
}

function fractionText(n, d) {
    const divisor = gcd(n, d);
    return n / divisor + '/' + d / divisor;
}

// Two denominators for the level: the same, one a multiple of the other, or neither.
function makeDenominators(difficulty, level) {
    const [low, high] = level.denominators;
    const a = randomInt(low, high);
    if (difficulty === 'easy') {
        return [a, a];
    }
    for (let attempt = 0; attempt < 100; attempt++) {
        const b = randomInt(low, high);
        const multiple = a % b === 0 || b % a === 0;
        const common = (a / gcd(a, b)) * b;
        if (a === b || common > level.lcm || multiple !== (difficulty === 'medium')) {
            continue;
        }
        return [a, b];
    }
    return null;
}

function makeAddSubtract(settings, sheet) {
    const level = ADD_LEVELS[settings.difficulty];
    for (let attempt = 0; attempt < 200; attempt++) {
        const denominators = makeDenominators(settings.difficulty, level);
        if (denominators === null) {
            continue;
        }
        const [d1, d2] = denominators;
        const n1 = simplestFraction(d1);
        const n2 = simplestFraction(d2);
        const common = (d1 / gcd(d1, d2)) * d2;
        const [m1, m2] = [n1 * (common / d1), n2 * (common / d2)];
        // + and - take turns; a subtraction has the larger fraction first.
        const turn = sheet.nextFractionSign || 0;
        const sign = settings.signs[turn % settings.signs.length];
        let [first, second] = [[n1, d1, m1], [n2, d2, m2]];
        if (sign === '-' && m1 < m2) {
            [first, second] = [second, first];
        }
        const result = sign === '+' ? first[2] + second[2] : first[2] - second[2];
        if (result <= 0 || result >= common) {
            continue;
        }
        // Easy needs no simplifying at the end.
        if (settings.difficulty === 'easy' && gcd(result, common) !== 1) {
            continue;
        }
        // Repeats are skipped here rather than by generateTest, so + and - keep their turns.
        const text = first[0] + '/' + first[1] + ' ' + sign + ' ' + second[0] + '/' + second[1];
        sheet.fractionsUsed ??= new Set();
        if (sheet.fractionsUsed.has(text) && attempt < 150) {
            continue;
        }
        sheet.fractionsUsed.add(text);
        sheet.nextFractionSign = turn + 1;
        const steps = [];
        if (d1 !== d2) {
            steps.push(first[0] + '/' + first[1] + ' = ' + first[2] + '/' + common + ', ' +
                second[0] + '/' + second[1] + ' = ' + second[2] + '/' + common);
        }
        let last = first[2] + '/' + common + ' ' + sign + ' ' + second[2] + '/' + common + ' = ' + result + '/' + common;
        if (gcd(result, common) !== 1) {
            last += ' = ' + fractionText(result, common);
        }
        steps.push(last);
        return {
            text,
            answer: fractionText(result, common),
            steps,
            difficulty: common,
        };
    }
    return null;
}

const TASKS = ['of', 'simplify', 'add'];

export const fractionsType = {
    id: 'fractions',
    name: 'Fractions',
    answerHint(settings) {
        return settings.task === 'simplify' || settings.task === 'add' ? 'Write the answer as a fraction in simplest form, e.g. 2/3' : '';
    },
    fields: [
        {
            name: 'task', label: 'Task', kind: 'choice', default: 'of',
            options: [
                { value: 'of', label: '3/4 of 20', hint: 'fraction of a number' },
                { value: 'simplify', label: '12/18', hint: 'simplify' },
                { value: 'add', label: '1/3 + 1/6', hint: 'add and subtract' },
            ],
        },
        {
            name: 'signs', label: 'Operations (pick one or more)', kind: 'multi', default: ['+', '-'],
            showWhen: { field: 'task', values: ['add'] },
            options: [
                { value: '+', label: '+', hint: 'Addition' },
                { value: '-', label: '-', hint: 'Subtraction' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: '1/4 of 20, 6/8, 2/7 + 3/7' },
                { value: 'medium', label: 'Medium', hint: '3/4 of 20, 12/18, 1/3 + 1/6' },
                { value: 'hard', label: 'Hard', hint: '5/12 of 360, 48/72, 2/5 + 1/4' },
            ],
        },
    ],

    validate(settings) {
        const task = settings.task ?? 'of';
        if (!TASKS.includes(task)) {
            return 'Unknown task.';
        }
        if (task === 'add' && (!Array.isArray(settings.signs) || settings.signs.length === 0)) {
            return 'Pick at least one operation.';
        }
        if (task === 'add' && !settings.signs.every((sign) => sign === '+' || sign === '-')) {
            return 'Unknown operation.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        const names = { of: 'Fraction of a number', simplify: 'Simplify fractions', add: 'Add and subtract fractions' };
        return names[settings.task ?? 'of'] + ' (' + settings.difficulty + ')';
    },

    makeProblem(settings, sheet) {
        if (settings.task === 'simplify') {
            return makeSimplify(settings);
        }
        if (settings.task === 'add') {
            return makeAddSubtract(settings, sheet);
        }
        return makeFractionOf(settings);
    },
};
