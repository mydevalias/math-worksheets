// Time: right answers, always past a full hour, minutes as each level promises.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest, isCorrect } from '../js/worksheet.js';

const STEP = { easy: 15, medium: 5, hard: 1 };

// "2 h 45 min", "3 h", "30 min" -> minutes
function readDuration(text) {
    const match = text.match(/^(?:(\d+) h)? ?(?:(\d+) min)?$/);
    assert.ok(match && text !== '', 'not a time: ' + text);
    return Number(match[1] || 0) * 60 + Number(match[2] || 0);
}

function readClock(text) {
    const [h, m] = text.split(':').map(Number);
    assert.ok(h >= 0 && h < 24 && m >= 0 && m < 60, text);
    return h * 60 + m;
}

function sheet(task, difficulty) {
    const outcome = generateTest({ type: 'time', count: 30, task, difficulty });
    assert.equal(outcome.error, undefined);
    return outcome.test;
}

for (const difficulty of ['easy', 'medium', 'hard']) {
    test(`adding times, ${difficulty}`, () => {
        let notQuarter = 0;
        for (let round = 0; round < 5; round++) {
            const made = sheet('add', difficulty);
            assert.match(made.answerHint, /hours and minutes/);
            for (const p of made.problems) {
                const [first, second] = p.text.split(' + ');
                const [a, b] = [readDuration(first), readDuration(second)];
                assert.equal(readDuration(p.answer), a + b, p.text + ' = ' + p.answer);
                // The minutes make an hour or more, and neither is whole hours.
                assert.ok(a % 60 + b % 60 >= 60, 'no full hour passed: ' + p.text);
                assert.ok(a % 60 !== 0 && b % 60 !== 0, p.text);
                assert.equal(a % STEP[difficulty], 0, p.text);
                assert.equal(b % STEP[difficulty], 0, p.text);
                if (a % 5 !== 0 || b % 5 !== 0) {
                    notQuarter++;
                }
                // The answer has no 60 min or more in it.
                assert.ok(!/(^| )([6-9]\d|\d{3,}) min/.test(p.answer), p.answer);
                assert.ok(isCorrect(p, p.answer.replaceAll(' ', '')), p.answer);
            }
        }
        if (difficulty === 'hard') {
            assert.ok(notQuarter > 30, 'hard should use any minute');
        }
    });

    test(`from one time to another, ${difficulty}`, () => {
        for (let round = 0; round < 5; round++) {
            for (const p of sheet('between', difficulty).problems) {
                const [, from, to] = p.text.match(/^from (\d+:\d\d) to (\d+:\d\d)$/);
                const [start, end] = [readClock(from), readClock(to)];
                assert.equal(p.answer, end - start, p.text);
                assert.equal(p.answerUnit, 'min');
                assert.ok(Math.floor(end / 60) > Math.floor(start / 60), 'no full hour passed: ' + p.text);
                assert.ok(start % 60 !== 0, 'starts on the hour: ' + p.text);
                assert.equal(start % STEP[difficulty], 0, p.text);
                assert.equal(p.answer % STEP[difficulty], 0, p.text);
                assert.ok(p.steps[0].endsWith('= ' + p.answer + ' min'), p.steps[0]);
            }
        }
    });
}
