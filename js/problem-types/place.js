// Place value: "value of 7 in 4738" = 700, or a number in expanded form,
// 4038 = 4000 + 30 + 8. For "value of", no digit comes twice in the number, so the
// question has one answer, and the digit asked about is never 0. The places asked about
// take turns. Expanded form on medium and hard often has a 0, which is left out of the sum.

import { randomInt, shuffle } from '../random.js';

const LEVELS = {
    easy: { digits: [3, 3], zeros: false },
    medium: { digits: [4, 4], zeros: true },
    hard: { digits: [5, 6], zeros: true },
};

// A number of `length` digits, all different, the first not 0.
function distinctDigits(length) {
    const digits = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, length);
    if (digits[0] === 0) {
        [digits[0], digits[1]] = [digits[1], digits[0]];
    }
    return digits;
}

// A number for expanded form; with `zeros`, about half have a 0 inside.
function expandedDigits(length, zeros) {
    const digits = [randomInt(1, 9)];
    for (let i = 1; i < length; i++) {
        digits.push(randomInt(1, 9));
    }
    if (zeros && Math.random() < 0.5) {
        digits[randomInt(1, length - 1)] = 0;
    }
    return digits;
}

function makeValueProblem(level, sheet) {
    const length = randomInt(level.digits[0], level.digits[1]);
    const digits = distinctDigits(length);
    // The places take turns, counted from the ones: 0 ones, 1 tens, 2 hundreds, ...
    const turn = sheet.nextPlace || 0;
    sheet.nextPlace = turn + 1;
    let place = turn % length;
    // The digit there must not be 0: then the place next to it.
    while (digits[length - 1 - place] === 0) {
        place = (place + 1) % length;
    }
    const digit = digits[length - 1 - place];
    const number = Number(digits.join(''));
    const value = digit * 10 ** place;
    return {
        text: 'value of ' + digit + ' in ' + number,
        answer: value,
        steps: [digit + ' x ' + 10 ** place + ' = ' + value],
        // Mixed, not ones first then tens: the places take turns already.
        difficulty: Math.random(),
    };
}

function makeExpandedProblem(level) {
    const length = randomInt(level.digits[0], level.digits[1]);
    const digits = expandedDigits(length, level.zeros);
    const number = Number(digits.join(''));
    const parts = digits.map((d, i) => d * 10 ** (length - 1 - i)).filter((part) => part > 0);
    const sum = parts.join(' + ');
    return {
        text: String(number),
        answer: sum,
        steps: [sum + ' = ' + number],
        difficulty: length,
    };
}

export const placeType = {
    id: 'place',
    name: 'Place value',
    answerHint(settings) {
        return settings.task === 'expanded' ? 'Write the number as a sum of its places, largest first, e.g. 4000 + 30 + 8' : '';
    },
    fields: [
        {
            name: 'task', label: 'Task', kind: 'choice', default: 'value',
            options: [
                { value: 'value', label: 'value of 7 in 4738', hint: '700' },
                { value: 'expanded', label: '4038 =', hint: '4000 + 30 + 8' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: '3 digits' },
                { value: 'medium', label: 'Medium', hint: '4 digits, some with 0' },
                { value: 'hard', label: 'Hard', hint: '5 or 6 digits' },
            ],
        },
    ],

    validate(settings) {
        if (settings.task !== 'value' && settings.task !== 'expanded') {
            return 'Unknown task.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        const name = settings.task === 'expanded' ? 'Expanded form' : 'Place value';
        return name + ' (' + settings.difficulty + ')';
    },

    makeProblem(settings, sheet) {
        const level = LEVELS[settings.difficulty];
        if (settings.task === 'expanded') {
            return makeExpandedProblem(level);
        }
        return makeValueProblem(level, sheet);
    },
};
