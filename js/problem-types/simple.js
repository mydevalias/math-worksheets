// One operation between two numbers with a chosen number of digits, e.g. 47 x 382.

import { randomInt } from '../random.js';

const OPERATIONS = {
    mul: { name: 'Multiplication', sign: 'x' },
    add: { name: 'Addition', sign: '+' },
    sub: { name: 'Subtraction', sign: '-' },
    div: { name: 'Division', sign: ':' },
};

function smallest(digits) {
    return digits === 1 ? 1 : 10 ** (digits - 1);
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

function makeNumbers(operation, digitsLeft, digitsRight, difficulty) {
    if (operation === 'div') {
        return makeDivision(digitsLeft, digitsRight, difficulty);
    }

    let a = randomNumber(digitsLeft, difficulty);
    let b = randomNumber(digitsRight, difficulty);

    if (operation === 'add') {
        return { a: a, b: b, result: a + b };
    }
    if (operation === 'sub') {
        if (a < b) {
            const temp = a;
            a = b;
            b = temp;
        }
        return { a: a, b: b, result: a - b };
    }
    return { a: a, b: b, result: a * b };
}

export const simpleType = {
    id: 'simple',
    name: 'One operation (digits)',
    fields: [
        {
            name: 'operation', label: 'Operation', kind: 'choice', default: 'mul',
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
        const { operation, digitsLeft, digitsRight } = settings;
        if (!OPERATIONS[operation]) {
            return 'Unknown operation.';
        }
        if (!(digitsLeft >= 1 && digitsLeft <= 6 && digitsRight >= 1 && digitsRight <= 6)) {
            return 'Digits must be between 1 and 6.';
        }
        if ((operation === 'sub' || operation === 'div') && digitsLeft < digitsRight) {
            return 'For subtraction and division the left side needs at least as many digits as the right side.';
        }
        return '';
    },

    title(settings) {
        const op = OPERATIONS[settings.operation];
        return op.name + ' - ' + settings.digitsLeft + ' digits ' + op.sign + ' ' +
            settings.digitsRight + ' digits (' + settings.difficulty + ')';
    },

    // Returns { text, answer }, or null if no problem fits these settings.
    makeProblem(settings) {
        const { operation, digitsLeft, digitsRight, difficulty } = settings;
        const numbers = makeNumbers(operation, digitsLeft, digitsRight, difficulty);
        if (numbers === null) {
            return null;
        }
        const sign = OPERATIONS[operation].sign;
        return { text: numbers.a + ' ' + sign + ' ' + numbers.b, answer: numbers.result };
    },

    signOf(operation) {
        return OPERATIONS[operation].sign;
    },
};
