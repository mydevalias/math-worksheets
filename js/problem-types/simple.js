// One operation between two numbers with a chosen number of digits, e.g. 47 x 382.

import { randomInt, shuffle } from '../random.js';

const OPERATIONS = {
    mul: { name: 'Multiplication', sign: 'x' },
    add: { name: 'Addition', sign: '+' },
    sub: { name: 'Subtraction', sign: '-' },
    div: { name: 'Division', sign: ':' },
};

// One-digit numbers start at 2: x 1, : 1 and + 1 teach nothing.
function smallest(digits) {
    return digits === 1 ? 2 : 10 ** (digits - 1);
}

function largest(digits) {
    return 10 ** digits - 1;
}

// easy:   any number
// medium: does not end in 0
// hard:   no 0 or 1 digits anywhere, does not end in 5
function fitsDifficulty(n, difficulty) {
    const text = String(n);
    const lastDigit = text[text.length - 1];
    if (difficulty === 'easy') {
        return true;
    }
    if (difficulty === 'medium') {
        return lastDigit !== '0';
    }
    if (text.includes('0') || text.includes('1')) {
        return false;
    }
    return lastDigit !== '5';
}

function randomNumber(digits, difficulty) {
    for (let attempt = 0; attempt < 1000; attempt++) {
        const n = randomInt(smallest(digits), largest(digits));
        if (fitsDifficulty(n, difficulty)) {
            return n;
        }
    }
    return randomInt(smallest(digits), largest(digits));
}

// Division: left = dividend digits, right = divisor digits. Always divides exactly.
function makeDivision(digitsLeft, digitsRight, difficulty) {
    for (let attempt = 0; attempt < 1000; attempt++) {
        const divisor = randomNumber(digitsRight, difficulty);
        const minQuotient = Math.max(2, Math.ceil(smallest(digitsLeft) / divisor));
        const maxQuotient = Math.floor(largest(digitsLeft) / divisor);
        if (minQuotient > maxQuotient) {
            continue;
        }
        const quotient = randomInt(minQuotient, maxQuotient);
        if (fitsDifficulty(quotient, difficulty) || attempt > 900) {
            return { a: divisor * quotient, b: divisor, result: quotient };
        }
    }
    return null;
}

// The digits of n from the units up, padded with 0 to `length`.
function digitsOf(n, length) {
    const digits = [];
    for (let i = 0; i < length; i++) {
        digits.push(Math.floor(n / 10 ** i) % 10);
    }
    return digits;
}

// Whether adding (or subtracting) b column by column carries (or borrows) anywhere.
function carries(operation, a, b) {
    const length = String(Math.max(a, b)).length;
    const aDigits = digitsOf(a, length);
    const bDigits = digitsOf(b, length);
    for (let i = 0; i < length; i++) {
        if (operation === 'add' && aDigits[i] + bDigits[i] >= 10) {
            return true;
        }
        if (operation === 'sub' && aDigits[i] < bDigits[i]) {
            return true;
        }
    }
    return false;
}

// Whether digit d may stand at position i (0 = units) of a number with `length` digits.
function digitFits(d, i, length, difficulty) {
    if (i === length - 1 && d === 0) {
        return false;
    }
    if (difficulty === 'medium' && i === 0 && d === 0) {
        return false;
    }
    if (difficulty === 'hard' && (d <= 1 || (i === 0 && d === 5))) {
        return false;
    }
    return true;
}

// a + b or a - b with no column carrying or borrowing: b is built digit by digit to fit a.
function makeWithoutCarrying(operation, digitsLeft, digitsRight, difficulty) {
    for (let attempt = 0; attempt < 500; attempt++) {
        const a = randomNumber(digitsLeft, difficulty);
        const aDigits = digitsOf(a, Math.max(digitsLeft, digitsRight));
        let b = 0;
        let possible = true;
        for (let i = 0; i < digitsRight && possible; i++) {
            const largestDigit = operation === 'add' ? 9 - aDigits[i] : aDigits[i];
            const choices = [];
            for (let d = 0; d <= largestDigit; d++) {
                if (digitFits(d, i, digitsRight, difficulty)) {
                    choices.push(d);
                }
            }
            if (choices.length === 0) {
                possible = false;
            } else {
                b += choices[randomInt(0, choices.length - 1)] * 10 ** i;
            }
        }
        if (possible && b >= 2 && a !== b) {
            return { a, b, result: operation === 'add' ? a + b : a - b };
        }
    }
    return null;
}

function makeNumbers(operation, digitsLeft, digitsRight, difficulty, carrying) {
    if (operation === 'div') {
        return makeDivision(digitsLeft, digitsRight, difficulty);
    }
    if (carrying === 'none') {
        return makeWithoutCarrying(operation, digitsLeft, digitsRight, difficulty);
    }
    if (carrying === 'with') {
        for (let attempt = 0; attempt < 500; attempt++) {
            const numbers = makeNumbers(operation, digitsLeft, digitsRight, difficulty, 'any');
            if (carries(operation, numbers.a, numbers.b)) {
                return numbers;
            }
        }
        return null;
    }

    let a = randomNumber(digitsLeft, difficulty);
    let b = randomNumber(digitsRight, difficulty);

    if (operation === 'add') {
        return { a: a, b: b, result: a + b };
    }
    if (operation === 'sub') {
        // a - a = 0 teaches nothing
        while (a === b) {
            b = randomNumber(digitsRight, difficulty);
        }
        if (a < b) {
            const temp = a;
            a = b;
            b = temp;
        }
        return { a: a, b: b, result: a - b };
    }
    return { a: a, b: b, result: a * b };
}

// How to check or work out the answer: for x, the product split by the places of
// the second number; otherwise the reverse operation.
function checkSteps(operation, { a, b, result }) {
    if (operation === 'mul') {
        const parts = [];
        const products = [];
        const digits = String(b);
        for (let i = 0; i < digits.length; i++) {
            const place = Number(digits[i]) * 10 ** (digits.length - 1 - i);
            if (place > 0) {
                parts.push(a + ' x ' + place);
                products.push(a * place);
            }
        }
        if (parts.length < 2) {
            return [];
        }
        return ['= ' + parts.join(' + '), '= ' + products.join(' + '), '= ' + result];
    }
    if (operation === 'add') {
        return ['check: ' + result + ' - ' + b + ' = ' + a];
    }
    if (operation === 'sub') {
        return ['check: ' + result + ' + ' + b + ' = ' + a];
    }
    return ['check: ' + result + ' x ' + b + ' = ' + a];
}

// The digits of the left and right number. - and : have the longer number on the left,
// whichever way round the digits were picked: 2 and 3 digits give 47 x 382 but 382 - 47.
function digitsFor(operation, { digitsLeft, digitsRight }) {
    if (operation === 'sub' || operation === 'div') {
        return [Math.max(digitsLeft, digitsRight), Math.min(digitsLeft, digitsRight)];
    }
    return [digitsLeft, digitsRight];
}

export const simpleType = {
    id: 'simple',
    name: 'One operation (digits)',
    fields: [
        {
            name: 'operations', label: 'Operations (pick one or more)', kind: 'multi', default: ['mul'],
            options: [
                { value: 'add', label: '+', hint: 'Addition' },
                { value: 'sub', label: '-', hint: 'Subtraction' },
                { value: 'mul', label: 'x', hint: 'Multiplication' },
                { value: 'div', label: ':', hint: 'Division' },
            ],
        },
        { name: 'digitsLeft', label: 'Digits left', kind: 'number', min: 1, max: 6, default: 2 },
        { name: 'digitsRight', label: 'Digits right', kind: 'number', min: 1, max: 6, default: 3 },
        {
            name: 'carrying', label: 'Carrying', kind: 'choice', default: 'any',
            showWhen: { field: 'operations', values: ['add', 'sub'] },
            options: [
                { value: 'any', label: 'Mixed', hint: 'some with, some without' },
                { value: 'none', label: 'Without', hint: 'no carrying or borrowing' },
                { value: 'with', label: 'With', hint: 'at least one carry or borrow' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'hard',
            options: [
                { value: 'easy', label: 'Easy', hint: 'any numbers' },
                { value: 'medium', label: 'Medium', hint: 'no numbers ending in 0' },
                { value: 'hard', label: 'Hard', hint: 'no 0 or 1 digits, not ending in 5' },
            ],
        },
    ],

    // Returns an error message, or '' when the settings are usable.
    validate(settings) {
        const { operations, digitsLeft, digitsRight } = settings;
        if (operations.length === 0) {
            return 'Pick at least one operation.';
        }
        if (!operations.every((operation) => OPERATIONS[operation])) {
            return 'Unknown operation.';
        }
        if (!(digitsLeft >= 1 && digitsLeft <= 6 && digitsRight >= 1 && digitsRight <= 6)) {
            return 'Digits must be between 1 and 6.';
        }
        if (!['any', 'none', 'with', undefined].includes(settings.carrying)) {
            return 'Unknown carrying choice.';
        }
        return '';
    },

    title(settings) {
        let carrying = '';
        if (settings.carrying === 'none') {
            carrying = ', no carrying';
        } else if (settings.carrying === 'with') {
            carrying = ', with carrying';
        }
        const level = ' (' + settings.difficulty + carrying + ')';
        if (settings.operations.length > 1) {
            const signs = settings.operations.map((operation) => OPERATIONS[operation].sign).join(' ');
            return 'Mixed [' + signs + '] ' + settings.digitsLeft + ' and ' + settings.digitsRight + ' digits' + level;
        }
        const op = OPERATIONS[settings.operations[0]];
        const [left, right] = digitsFor(settings.operations[0], settings);
        return op.name + ' - ' + left + ' digits ' + op.sign + ' ' + right + ' digits' + level;
    },

    // Returns { text, answer }, or null if no problem fits these settings.
    makeProblem(settings, sheet) {
        // The picked operations take turns, each round in a new order.
        if (!sheet.nextOperations || sheet.nextOperations.length === 0) {
            sheet.nextOperations = shuffle(settings.operations);
        }
        const operation = sheet.nextOperations.pop();
        const [digitsLeft, digitsRight] = digitsFor(operation, settings);
        const { difficulty } = settings;
        // Carrying is only asked for + and -; the page leaves it out otherwise.
        const carrying = operation === 'add' || operation === 'sub' ? settings.carrying || 'any' : 'any';
        const numbers = makeNumbers(operation, digitsLeft, digitsRight, difficulty, carrying);
        if (numbers === null) {
            return null;
        }
        const sign = OPERATIONS[operation].sign;
        return {
            text: numbers.a + ' ' + sign + ' ' + numbers.b,
            answer: numbers.result,
            steps: checkSteps(operation, numbers),
        };
    },

    signOf(operation) {
        return OPERATIONS[operation].sign;
    },
};
