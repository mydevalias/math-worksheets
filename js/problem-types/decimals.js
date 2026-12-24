// Decimals: 2.5 + 1.7, 3.5 - 1.27, 0.4 x 0.3 = 0.12, 1.2 : 0.3 = 4.
// Numbers are kept as whole numbers of tenths or hundredths, so the sums are exact.
// No x 1, : 1 or + 0; the last digit of every decimal is not 0 (never 2.50); subtractions
// never go below 0 and divisions are exact. Hard has the classic traps: different numbers
// of decimal places (3.5 - 1.27) and decimal times decimal (0.4 x 0.3 = 0.12, not 1.2).
// Sheets write decimals with a point or a comma, as the language does, or as picked.

import { randomInt } from '../random.js';

const OPERATIONS = ['+', '-', 'x', ':'];

// Languages that write 2,5.
const COMMA_LANGUAGES = ['es', 'ro', 'de'];

// A decimal: `units` of 10^-places, e.g. { units: 125, places: 2 } is 1.25.
function decimal(units, places) {
    return { units, places };
}

// The text of a decimal, without zeros at the end: 2.50 -> 2.5, 3.00 -> 3
function text({ units, places }) {
    let digits = String(units);
    if (places === 0) {
        return digits;
    }
    digits = digits.padStart(places + 1, '0');
    const whole = digits.slice(0, -places);
    const fraction = digits.slice(-places).replace(/0+$/, '');
    return fraction === '' ? whole : whole + '.' + fraction;
}

// The text with exactly `wanted` decimals, for lining up: 3.5 -> 3.50
function paddedText({ units, places }, wanted) {
    const digits = String(units * 10 ** (wanted - places)).padStart(wanted + 1, '0');
    return digits.slice(0, -wanted) + '.' + digits.slice(-wanted);
}

function valueOf({ units, places }) {
    return units / 10 ** places;
}

// A number of `places` decimals from low to high (in those units) whose last digit is not 0.
function randomDecimal(low, high, places) {
    let units = randomInt(low, high);
    while (units % 10 === 0) {
        units = randomInt(low, high);
    }
    return decimal(units, places);
}

// The two as whole numbers of the same unit: 3.5 and 1.27 -> 350 and 127 (hundredths)
function sameUnits(a, b) {
    const places = Math.max(a.places, b.places);
    return [a.units * 10 ** (places - a.places), b.units * 10 ** (places - b.places), places];
}

// ---------- The problems ----------

// Easy uses tenths, medium hundredths, hard a tenth and a hundredth together.
function addOrSubtract(op, difficulty) {
    let a;
    let b;
    if (difficulty === 'easy') {
        [a, b] = [randomDecimal(1, 99, 1), randomDecimal(1, 99, 1)];
    } else if (difficulty === 'medium') {
        [a, b] = [randomDecimal(1, 999, 2), randomDecimal(1, 999, 2)];
    } else {
        [a, b] = [randomDecimal(11, 999, 1), randomDecimal(101, 9999, 2)];
        if (Math.random() < 0.5) {
            [a, b] = [b, a];
        }
    }
    let [x, y, places] = sameUnits(a, b);
    if (op === '-' && x < y) {
        [a, b] = [b, a];
        [x, y] = [y, x];
    }
    const result = decimal(op === '+' ? x + y : x - y, places);
    if (result.units === 0) {
        return null;
    }
    return {
        question: text(a) + ' ' + op + ' ' + text(b),
        result,
        // Lined up: 3.50 - 1.27 = 2.23
        steps: [paddedText(a, places) + ' ' + op + ' ' + paddedText(b, places) + ' = ' + paddedText(result, places)],
    };
}

function multiply(difficulty) {
    let a;
    let b;
    if (difficulty === 'easy') {
        [a, b] = [randomDecimal(2, 99, 1), decimal(randomInt(2, 9), 0)];
    } else if (difficulty === 'medium') {
        [a, b] = [randomDecimal(11, 999, 2), decimal(randomInt(2, 9), 0)];
    } else {
        [a, b] = [randomDecimal(2, 99, 1), randomDecimal(2, 99, 1)];
    }
    const result = decimal(a.units * b.units, a.places + b.places);
    // 0.4 x 0.3: 4 x 3 = 12 → 0.12
    return {
        question: text(a) + ' x ' + text(b),
        result,
        steps: [text(a) + ' x ' + text(b) + ': ' + a.units + ' x ' + b.units + ' = ' + a.units * b.units + ' → ' + text(result)],
    };
}

function divide(difficulty) {
    if (difficulty === 'hard') {
        // By a decimal: 1.2 : 0.3 = 12 : 3 = 4, or 0.56 : 0.7 = 5.6 : 7 = 0.8
        // A divisor up to 4.9, so the division stays short.
        const divisor = randomDecimal(2, 49, 1);
        const quotient = Math.random() < 0.5 ? decimal(randomInt(2, 12), 0) : randomDecimal(2, 99, 1);
        const dividend = decimal(divisor.units * quotient.units, divisor.places + quotient.places);
        const shifted = decimal(dividend.units, dividend.places - 1);
        return {
            question: text(dividend) + ' : ' + text(divisor),
            result: quotient,
            steps: [text(dividend) + ' : ' + text(divisor) + ' = ' + text(shifted) + ' : ' + divisor.units + ' = ' + text(quotient)],
        };
    }
    // By a whole number: 2.4 : 3: 24 : 3 = 8 → 0.8
    const places = difficulty === 'easy' ? 1 : 2;
    const quotient = randomDecimal(2, places === 1 ? 99 : 999, places);
    const divisor = randomInt(2, 9);
    const dividend = decimal(quotient.units * divisor, places);
    return {
        question: text(dividend) + ' : ' + divisor,
        result: quotient,
        steps: [text(dividend) + ' : ' + divisor + ': ' + dividend.units + ' : ' + divisor + ' = ' + quotient.units + ' → ' + text(quotient)],
    };
}

function makeDecimal(op, difficulty) {
    if (op === 'x') {
        return multiply(difficulty);
    }
    if (op === ':') {
        return divide(difficulty);
    }
    return addOrSubtract(op, difficulty);
}

// Point or comma, as picked or as the language writes decimals.
function separatorFor(settings) {
    if (settings.separator === 'comma' || settings.separator === 'point') {
        return settings.separator;
    }
    return COMMA_LANGUAGES.includes(settings.language) ? 'comma' : 'point';
}

function withSeparator(line, separator) {
    return separator === 'comma' ? line.replace(/(\d)\.(\d)/g, '$1,$2') : line;
}

export const decimalsType = {
    id: 'decimals',
    name: 'Decimals',
    fields: [
        {
            name: 'operations', label: 'Operations (pick one or more)', kind: 'multi', default: ['+', '-'],
            options: [
                { value: '+', label: '+', hint: '2.5 + 1.7' },
                { value: '-', label: '-', hint: '3.5 - 1.27' },
                { value: 'x', label: 'x', hint: '0.4 x 0.3' },
                { value: ':', label: ':', hint: '1.2 : 0.3' },
            ],
        },
        {
            name: 'separator', label: 'Write decimals with', kind: 'choice', default: 'auto',
            options: [
                { value: 'auto', label: '2.5 / 2,5', hint: 'as the language does' },
                { value: 'point', label: '2.5', hint: 'a point' },
                { value: 'comma', label: '2,5', hint: 'a comma' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: 'tenths; x and : by 2 to 9' },
                { value: 'medium', label: 'Medium', hint: 'hundredths; x and : by 2 to 9' },
                { value: 'hard', label: 'Hard', hint: '3.5 - 1.27, 0.4 x 0.3, 1.2 : 0.3' },
            ],
        },
    ],

    validate(settings) {
        if (!Array.isArray(settings.operations) || settings.operations.length === 0) {
            return 'Pick at least one operation.';
        }
        if (!settings.operations.every((op) => OPERATIONS.includes(op))) {
            return 'Unknown operation.';
        }
        if (settings.separator !== undefined && !['auto', 'point', 'comma'].includes(settings.separator)) {
            return 'Unknown way to write decimals.';
        }
        return ['easy', 'medium', 'hard'].includes(settings.difficulty) ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return 'Decimals [' + settings.operations.join(' ') + '] (' + settings.difficulty + ')';
    },

    // The picked operations take turns; repeats are skipped here, so the turns hold.
    makeProblem(settings, sheet) {
        const turn = sheet.nextDecimal || 0;
        sheet.nextDecimal = turn + 1;
        const op = settings.operations[turn % settings.operations.length];
        sheet.decimalsUsed ??= new Set();
        let made = null;
        for (let attempt = 0; attempt < 50; attempt++) {
            made = makeDecimal(op, settings.difficulty);
            if (made !== null && !sheet.decimalsUsed.has(made.question)) {
                break;
            }
        }
        if (made === null) {
            return null;
        }
        sheet.decimalsUsed.add(made.question);
        const separator = separatorFor(settings);
        return {
            text: withSeparator(made.question, separator),
            answer: valueOf(made.result),
            shownAnswer: withSeparator(text(made.result), separator),
            steps: made.steps.map((line) => withSeparator(line, separator)),
            difficulty: valueOf(made.result),
        };
    },
};
