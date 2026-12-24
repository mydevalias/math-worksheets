// Time: adding times, 2 h 45 min + 1 h 30 min = 4 h 15 min, and how long from one time
// to another, from 14:45 to 16:20 = 95 min. Both always pass a full hour (the minutes
// add up to 60 or more, or the clock goes past :00), or they would be plain sums.
// Easy uses quarter hours, medium 5 minutes, hard any minute. 24-hour clock.

import { randomInt } from '../random.js';

// step: minutes are multiples of it; longest: the longest time from one to the other.
const LEVELS = {
    easy: { step: 15, longest: 120, hours: 2 },
    medium: { step: 5, longest: 180, hours: 3 },
    hard: { step: 1, longest: 300, hours: 5 },
};

function minutesOf(level, low, high) {
    return level.step * randomInt(Math.ceil(low / level.step), Math.floor(high / level.step));
}

function clock(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h + ':' + String(m).padStart(2, '0');
}

function hoursAndMinutes(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h === 0) {
        return m + ' min';
    }
    return m === 0 ? h + ' h' : h + ' h ' + m + ' min';
}

function makeAdd(level) {
    for (let attempt = 0; attempt < 200; attempt++) {
        const [m1, m2] = [minutesOf(level, 5, 55), minutesOf(level, 5, 55)];
        // The minutes make at least an hour, and neither time is whole hours.
        if (m1 + m2 < 60 || m1 === 0 || m2 === 0) {
            continue;
        }
        const [h1, h2] = [randomInt(1, level.hours), randomInt(0, level.hours)];
        const total = (h1 + h2) * 60 + m1 + m2;
        const second = hoursAndMinutes(h2 * 60 + m2);
        return {
            text: hoursAndMinutes(h1 * 60 + m1) + ' + ' + second,
            answer: hoursAndMinutes(total),
            steps: [(h1 + h2) + ' h, ' + m1 + ' min + ' + m2 + ' min = ' + (m1 + m2) + ' min = ' +
                hoursAndMinutes(m1 + m2) + ', ' + (h1 + h2) + ' h + ' + hoursAndMinutes(m1 + m2) + ' = ' + hoursAndMinutes(total)],
            difficulty: total,
        };
    }
    return null;
}

function makeBetween(level) {
    for (let attempt = 0; attempt < 200; attempt++) {
        const start = randomInt(7, 19) * 60 + minutesOf(level, 5, 55);
        const length = minutesOf(level, 20, level.longest);
        const end = start + length;
        // Past a full hour, not starting on one, and the same day.
        if (start % 60 === 0 || Math.floor(end / 60) === Math.floor(start / 60) || end >= 24 * 60) {
            continue;
        }
        const nextHour = (Math.floor(start / 60) + 1) * 60;
        const toHour = nextHour - start;
        return {
            text: 'from ' + clock(start) + ' to ' + clock(end),
            answer: length,
            answerUnit: 'min',
            // Up to the full hour, then on: 14:45 → 15:00: 15 min, 15:00 → 16:20: 80 min
            steps: [clock(start) + ' → ' + clock(nextHour) + ': ' + toHour + ' min, ' + clock(nextHour) + ' → ' + clock(end) +
                ': ' + (end - nextHour) + ' min, ' + toHour + ' + ' + (end - nextHour) + ' = ' + length + ' min'],
            difficulty: length,
        };
    }
    return null;
}

export const timeType = {
    id: 'time',
    name: 'Time',
    answerHint(settings) {
        return settings.task === 'add' ? 'Write the answer as hours and minutes, e.g. 4 h 15 min' : '';
    },
    fields: [
        {
            name: 'task', label: 'Task', kind: 'choice', default: 'add',
            options: [
                { value: 'add', label: '2 h 45 min + 1 h 30 min', hint: '= 4 h 15 min' },
                { value: 'between', label: '14:45 → 16:20', hint: '= 95 min' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: 'quarter hours' },
                { value: 'medium', label: 'Medium', hint: 'every 5 minutes' },
                { value: 'hard', label: 'Hard', hint: 'any minute' },
            ],
        },
    ],

    validate(settings) {
        if (settings.task !== 'add' && settings.task !== 'between') {
            return 'Unknown task.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        return (settings.task === 'add' ? 'Adding times' : 'How long from one time to another') + ' (' + settings.difficulty + ')';
    },

    makeProblem(settings) {
        const level = LEVELS[settings.difficulty];
        return settings.task === 'add' ? makeAdd(level) : makeBetween(level);
    },
};
