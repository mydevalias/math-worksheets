// Making a test from settings, and turning it into a printable text file.
// No page code here, so it can also run in Node for the tests.

import { findType } from './problem-types/index.js';

export const MAX_PROBLEMS = 200;

function newId() {
    if (globalThis.crypto && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.floor(Math.random() * 16);
        const v = c === 'x' ? r : (r % 4) + 8;
        return v.toString(16);
    });
}

function nowText() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
        ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}

// settings = { type, count, ...the type's own fields }
// Returns { test } or { error }
export function generateTest(settings) {
    const type = findType(settings.type);
    if (!type) {
        return { error: 'Unknown problem type.' };
    }
    const count = settings.count;
    if (!(count >= 1 && count <= MAX_PROBLEMS)) {
        return { error: 'Number of problems must be between 1 and ' + MAX_PROBLEMS + '.' };
    }
    const settingsError = type.validate(settings);
    if (settingsError) {
        return { error: settingsError };
    }

    const problems = [];
    const seen = new Set();
    let attempts = 0;
    while (problems.length < count && attempts < count * 50) {
        attempts++;
        const problem = type.makeProblem(settings);
        if (problem === null) {
            return { error: 'Could not make problems with these settings. Try other digits or operations.' };
        }
        // Allow repeats only if there are not enough different problems (e.g. 1 digit x 1 digit)
        if (seen.has(problem.text) && attempts < count * 40) {
            continue;
        }
        seen.add(problem.text);
        problems.push(problem);
    }

    const test = {
        id: newId(),
        date: nowText(),
        title: type.title(settings),
        settings: settings,
        problems: problems,
        typed: [],
        score: null,
        // How often the answers were revealed: by checking (shows corrections) or by downloading them.
        timesChecked: 0,
        timesAnswersDownloaded: 0,
    };
    return { test: test };
}

export function buildText(test, withAnswers) {
    const problems = test.problems;

    let longestAnswer = 0;
    for (const p of problems) {
        longestAnswer = Math.max(longestAnswer, String(p.answer).length);
    }
    const blankWidth = Math.max(8, longestAnswer + 2);
    const numberWidth = String(problems.length).length;

    const cells = [];
    for (let i = 0; i < problems.length; i++) {
        const p = problems[i];
        const answer = withAnswers ? String(p.answer).padEnd(blankWidth) : '_'.repeat(blankWidth);
        const number = String(i + 1).padStart(numberWidth);
        cells.push(number + ') ' + p.text + ' = ' + answer);
    }

    let cellWidth = 0;
    for (const cell of cells) {
        cellWidth = Math.max(cellWidth, cell.length);
    }
    let columns = 1;
    if (cellWidth <= 25) {
        columns = 3;
    } else if (cellWidth <= 40) {
        columns = 2;
    }
    const rows = Math.ceil(cells.length / columns);

    const lines = [];
    lines.push(test.title.toUpperCase() + (withAnswers ? '  -  ANSWERS' : ''));
    lines.push('Date: ' + test.date + '    Name: ______________');
    lines.push('Test ID: ' + test.id);
    lines.push('');

    for (let row = 0; row < rows; row++) {
        const parts = [];
        for (let column = 0; column < columns; column++) {
            const index = row + column * rows;
            if (index < cells.length) {
                parts.push(cells[index].padEnd(cellWidth));
            }
        }
        lines.push(parts.join('   ').trimEnd());
        lines.push('');
    }
    return lines.join('\n');
}
