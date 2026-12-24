// Percent, three tasks:
// - of a number, 25% of 80 = 20: the answer is always a whole number.
// - a fraction as a percent, 3/4 = 75 %: denominators that go into 100.
// - a percent as a fraction, 40% = 2/5: in simplest form.
// Easy uses the friendly percents (10, 20, 25, 50), medium the usual ones (5, 15, 75, ...),
// hard any percent. Never 100% or 0%, and every answer is at least 1.

import { randomInt, pickOne } from '../random.js';

const LEVELS = {
    easy: { percents: [10, 20, 25, 50], largest: 200, denominators: [2, 4, 5, 10] },
    medium: { percents: [5, 15, 30, 40, 60, 70, 75, 80, 90], largest: 500, denominators: [4, 5, 10, 20] },
    hard: { percents: 'any', largest: 1000, denominators: [20, 25, 50] },
};

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function pickPercent(level) {
    if (level.percents === 'any') {
        // Any percent, but not the friendly ones of easy and medium.
        let percent = randomInt(2, 98);
        while (LEVELS.easy.percents.includes(percent) || LEVELS.medium.percents.includes(percent)) {
            percent = randomInt(2, 98);
        }
        return percent;
    }
    return pickOne(level.percents);
}

function makeOf(level) {
    for (let attempt = 0; attempt < 500; attempt++) {
        const percent = pickPercent(level);
        // The number must make percent x number a multiple of 100.
        const step = 100 / gcd(percent, 100);
        const most = Math.floor(level.largest / step);
        if (most < 2) {
            continue;
        }
        const number = step * randomInt(Math.max(2, Math.ceil(20 / step)), most);
        const answer = (percent * number) / 100;
        if (answer < 1 || number > level.largest) {
            continue;
        }
        return {
            text: percent + '% of ' + number,
            answer,
            steps: [number + ' x ' + percent + ' : 100 = ' + number * percent + ' : 100 = ' + answer],
            difficulty: number,
        };
    }
    return null;
}

// A fraction n/d, simplest form, less than 1, with d going into 100.
function makeFraction(level) {
    const d = pickOne(level.denominators);
    let n = randomInt(1, d - 1);
    while (gcd(n, d) !== 1) {
        n = randomInt(1, d - 1);
    }
    return [n, d];
}

function makeToPercent(level) {
    const [n, d] = makeFraction(level);
    const percent = (n * 100) / d;
    return {
        text: n + '/' + d,
        answer: percent,
        answerUnit: '%',
        steps: [n + '/' + d + ' = ' + n * (100 / d) + '/100 = ' + percent + '%'],
        difficulty: d,
    };
}

function makeToFraction(level) {
    const [n, d] = makeFraction(level);
    const percent = (n * 100) / d;
    return {
        text: percent + '%',
        answer: n + '/' + d,
        steps: [percent + '% = ' + percent + '/100 = ' + n + '/' + d],
        difficulty: d,
    };
}

const MAKERS = { of: makeOf, toPercent: makeToPercent, toFraction: makeToFraction };

export const percentType = {
    id: 'percent',
    name: 'Percent',
    answerHint(settings) {
        return settings.task === 'toFraction' ? 'Write the answer as a fraction in simplest form, e.g. 2/3' : '';
    },
    fields: [
        {
            name: 'task', label: 'Task', kind: 'choice', default: 'of',
            options: [
                { value: 'of', label: '25% of 80', hint: '= 20' },
                { value: 'toPercent', label: '3/4', hint: '= 75%' },
                { value: 'toFraction', label: '40%', hint: '= 2/5' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: '10%, 20%, 25%, 50%, 1/4' },
                { value: 'medium', label: 'Medium', hint: '5%, 15%, 75%, 3/20' },
                { value: 'hard', label: 'Hard', hint: 'any percent, 7/25' },
            ],
        },
    ],

    validate(settings) {
        if (!MAKERS[settings.task]) {
            return 'Unknown task.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        const names = { of: 'Percent of a number', toPercent: 'Fractions as percent', toFraction: 'Percent as fractions' };
        return names[settings.task] + ' (' + settings.difficulty + ')';
    },

    makeProblem(settings) {
        return MAKERS[settings.task](LEVELS[settings.difficulty]);
    },
};
