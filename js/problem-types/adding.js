// Adding a list of 3 to 6 numbers, e.g. 348 + 1205 + 76 + 590, written under each other
// on paper. The point is carrying, so columns must carry: on easy at least one, on medium
// the ones and the tens, on hard every column but the last. No number ends in 0
// (nothing to add in that column) and no number comes twice in one sum.

import { randomInt, pickOne } from '../random.js';

// digits: the lengths a number may have; carries: which columns must carry
// ('one' = any one column, 'low' = ones and tens, 'all' = every column but the last).
// Hard also wants at least two different lengths, so the columns do not line up by themselves.
const LEVELS = {
    easy: { digits: [2], carries: 'one' },
    medium: { digits: [3], carries: 'low' },
    hard: { digits: [2, 3, 4], carries: 'all' },
};

const COUNTS = ['3', '4', '5', '6'];

// Which columns carry when the numbers are added: [true, false, ...] from the ones up.
function carriesOf(numbers) {
    const longest = Math.max(...numbers.map((n) => String(n).length));
    const carries = [];
    let carry = 0;
    for (let column = 0; column < longest; column++) {
        let sum = carry;
        for (const n of numbers) {
            sum += Math.floor(n / 10 ** column) % 10;
        }
        carry = Math.floor(sum / 10);
        carries.push(carry > 0);
    }
    return carries;
}

function carriesEnough(numbers, rule) {
    const carries = carriesOf(numbers);
    if (rule === 'one') {
        return carries.some(Boolean);
    }
    if (rule === 'low') {
        return carries[0] && carries[1];
    }
    // Every column below the top one of the longest number.
    return carries.slice(0, -1).every(Boolean);
}

function randomNumber(digits) {
    let n = randomInt(10 ** (digits - 1), 10 ** digits - 1);
    while (n % 10 === 0) {
        n = randomInt(10 ** (digits - 1), 10 ** digits - 1);
    }
    return n;
}

function makeNumbers(level, count) {
    for (let attempt = 0; attempt < 500; attempt++) {
        const numbers = [];
        for (let i = 0; i < count; i++) {
            numbers.push(randomNumber(pickOne(level.digits)));
        }
        const lengths = new Set(numbers.map((n) => String(n).length));
        if (level.digits.length > 1 && lengths.size < 2) {
            continue;
        }
        if (new Set(numbers).size < count) {
            continue;
        }
        if (carriesEnough(numbers, level.carries)) {
            return numbers;
        }
    }
    return null;
}

// The running total: 348 + 1205 = 1553, 1553 + 76 = 1629
function runningTotal(numbers) {
    const steps = [];
    let total = numbers[0];
    for (const n of numbers.slice(1)) {
        steps.push(total + ' + ' + n + ' = ' + (total + n));
        total += n;
    }
    return steps;
}

export const addingType = {
    id: 'adding',
    name: 'Adding a list of numbers',
    fields: [
        {
            name: 'howMany', label: 'Numbers to add', kind: 'choice', default: '3',
            options: [
                { value: '3', label: '3', hint: '27 + 58 + 46' },
                { value: '4', label: '4', hint: '27 + 58 + 46 + 39' },
                { value: '5', label: '5', hint: '27 + 58 + 46 + 39 + 14' },
                { value: '6', label: '6', hint: '27 + 58 + 46 + 39 + 14 + 65' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: '2 digits, at least one carry' },
                { value: 'medium', label: 'Medium', hint: '3 digits, the ones and tens carry' },
                { value: 'hard', label: 'Hard', hint: '2 to 4 digits mixed, every column carries' },
            ],
        },
    ],

    validate(settings) {
        if (!COUNTS.includes(settings.howMany)) {
            return 'Unknown number of numbers.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return 'Adding ' + settings.howMany + ' numbers (' + settings.difficulty + ')';
    },

    makeProblem(settings) {
        const numbers = makeNumbers(LEVELS[settings.difficulty], Number(settings.howMany));
        if (numbers === null) {
            return null;
        }
        const total = numbers.reduce((sum, n) => sum + n, 0);
        return {
            text: numbers.join(' + '),
            answer: total,
            steps: runningTotal(numbers),
            difficulty: carriesOf(numbers).filter(Boolean).length,
        };
    },
};

// For tests.
export { carriesOf };
