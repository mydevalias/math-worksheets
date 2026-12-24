// Making a test from settings, and turning it into a printable text file.
// No page code here, so it can also run in Node for the tests.

import { findType } from './problem-types/index.js';
import { LANGUAGES } from './problem-types/word.js';
import { translate } from './texts/index.js';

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

// "12 + 8 =", or for an equation "3 x a + 5 = 26   a =". A problem that already has its
// result, such as "3 + 4 x 5 = 35" for putting in the brackets, gives its own `prompt`.
export function question(problem) {
    if (problem.answerLabel) {
        return problem.text + ' ' + problem.answerLabel;
    }
    if (problem.prompt) {
        return problem.text + ' ' + problem.prompt;
    }
    if (problem.unknown) {
        return problem.text + '   ' + problem.unknown + ' =';
    }
    return problem.text + ' =';
}

// The answer as the sheet shows it: a decimal answer is a number for checking (2.5 and
// 2,5 are both right) but is shown as the sheet writes decimals, given as shownAnswer.
export function shownAnswer(problem) {
    return problem.shownAnswer ?? String(problem.answer);
}

// Whether what was typed is the answer. Numbers may be typed with spaces (1 000);
// text answers (9 r 2, XLVII) ignore spaces and capitals, and "rest" counts as "r".
export function isCorrect(problem, typed) {
    // A typed minus may be the long one (−) that some keyboards give.
    const cleaned = typed.trim().toUpperCase().replace(/\s+/g, '').replace('REST', 'R').replace(/\u2212/g, '-');
    if (cleaned === '') {
        return false;
    }
    if (typeof problem.answer === 'number') {
        // Many languages write 2.5 as 2,5.
        return Number(cleaned.replace(',', '.')) === problem.answer;
    }
    return cleaned === String(problem.answer).toUpperCase().replace(/\s+/g, '');
}

// settings = { type, count, language, ...the type's own fields }; no language means English.
// sheet: what type.loadSheet gave, for the types that load their problems.
// Returns { test } or { error }
export function generateTest(settings, sheet = {}) {
    const outcome = makeTest(settings, sheet);
    return outcome.error ? { error: translate(outcome.error, settings.language) } : outcome;
}

// A problem in the language of the sheet. Word problems come in it already.
export function translateProblem(problem, language) {
    if (problem.answerLabel) {
        return problem;
    }
    return {
        ...problem,
        text: translate(problem.text, language),
        steps: (problem.steps || []).map((step) => translate(step, language)),
    };
}

// What the sheet says about writing the answers; some types say it only for some settings.
function answerHintOf(type, settings) {
    if (typeof type.answerHint === 'function') {
        return type.answerHint(settings);
    }
    return type.answerHint || '';
}

function makeTest(settings, sheet) {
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

    // `sheet` is shared by all problems of this test, so a type can balance them
    // (e.g. use every operation about equally, and no shape twice).
    const problems = [];
    const seen = new Set();
    let attempts = 0;
    while (problems.length < count && attempts < count * 50) {
        attempts++;
        const problem = type.makeProblem(settings, sheet);
        if (problem === null) {
            return { error: 'Could not make problems with these settings. Try other digits or operations.' };
        }
        // Allow repeats only if there are not enough different problems (e.g. 1 digit x 1 digit)
        if (seen.has(problem.text) && attempts < count * 40) {
            continue;
        }
        seen.add(problem.text);
        problems.push(translateProblem(problem, settings.language));
    }
    // Easier problems first. sort() keeps the order of equally hard ones.
    problems.sort((x, y) => (x.difficulty || 0) - (y.difficulty || 0));

    const test = {
        id: newId(),
        date: nowText(),
        title: type.onePerPage ? type.title(settings) : translate(type.title(settings), settings.language),
        answerHint: translate(answerHintOf(type, settings), settings.language),
        labels: LANGUAGES[settings.language || 'en'].labels,
        settings: settings,
        problems: problems,
        typed: [],
        score: null,
    };

    if (type.onePerPage) {
        return { test: test };
    }
    const page = layOut(test, false);
    if (page.lines.length > PAGE_LINES) {
        return { error: 'Only ' + page.capacity + ' problems like these fit on one A4 page. Pick ' + page.capacity + ' or fewer.' };
    }
    return { test: test };
}

// The text file is meant to be printed on A4: about 80 characters fit across
// and about 60 lines fit down a page in a monospace font at 10-11 pt.
// The test always fits one page; generateTest refuses more problems than that.
const PAGE_WIDTH = 80;
const PAGE_LINES = 60;
const COLUMN_GAP = '   ';

// Tests saved before word problems existed have no labels.
function labelsOf(test) {
    return test.labels || LANGUAGES.en.labels;
}

function headerLines(test, heading) {
    const labels = labelsOf(test);
    const lines = [];
    const title = test.title.toUpperCase() + (heading ? '  -  ' + heading.toUpperCase() : '');
    lines.push(...wrapText(title, PAGE_WIDTH));
    lines.push(labels.date + ': ' + test.date + '    ' + labels.name + ': ______________');
    lines.push((test.number ? labels.test + ' ' + test.number + '    ' : '') + 'ID: ' + test.id);
    if (test.answerHint) {
        lines.push(...wrapText(test.answerHint, PAGE_WIDTH));
    }
    lines.push('');
    return lines;
}

function blankWidth(test) {
    let longestAnswer = 0;
    for (const p of test.problems) {
        longestAnswer = Math.max(longestAnswer, shownAnswer(p).length);
    }
    return Math.max(8, longestAnswer + 2);
}

// "12) 3 x a + 5 = 26   a = ________ cm"
function problemLine(test, index, withAnswer) {
    const p = test.problems[index];
    const width = blankWidth(test);
    const answer = withAnswer ? shownAnswer(p).padEnd(width) : '_'.repeat(width);
    const number = String(index + 1).padStart(String(test.problems.length).length);
    return number + ') ' + question(p) + ' ' + answer + (p.answerUnit ? ' ' + p.answerUnit : '');
}

// The lines of the page, and how many problems like these one page holds.
function layOut(test, withAnswers) {
    const cells = [];
    for (let i = 0; i < test.problems.length; i++) {
        cells.push(problemLine(test, i, withAnswers).trimEnd());
    }
    let cellWidth = 0;
    for (const cell of cells) {
        cellWidth = Math.max(cellWidth, textWidth(cell));
    }
    // As many columns as fit across the page, at most 3; long expressions get one per line.
    let columns = 3;
    while (columns > 1 && columns * cellWidth + (columns - 1) * COLUMN_GAP.length > PAGE_WIDTH) {
        columns--;
    }
    const rows = Math.ceil(cells.length / columns);

    const lines = headerLines(test, withAnswers ? labelsOf(test).answers : '');
    const capacity = columns * (PAGE_LINES - lines.length);
    // The rest of the page is shared out as blank lines under each row: room to work.
    const linesPerRow = Math.floor((PAGE_LINES - lines.length) / rows);

    for (let row = 0; row < rows; row++) {
        const parts = [];
        for (let column = 0; column < columns; column++) {
            const index = row + column * rows;
            if (index < cells.length) {
                parts.push(padText(cells[index], cellWidth));
            }
        }
        lines.push(parts.join(COLUMN_GAP).trimEnd());
        for (let blank = 1; blank < linesPerRow; blank++) {
            lines.push('');
        }
    }
    return { lines, capacity };
}

function padText(text, width) {
    return text + ' '.repeat(Math.max(0, width - textWidth(text)));
}

// How many columns a text takes: Chinese characters are two wide, and the marks that
// Hindi puts on a letter take no room of their own.
export function textWidth(text) {
    let width = 0;
    for (const character of text) {
        if (/\p{Mn}/u.test(character)) {
            continue;
        }
        width += /[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u.test(character) ? 2 : 1;
    }
    return width;
}

// Splits a text into lines of at most `width` columns, between words. Chinese has no
// spaces, so there any character may start a line, except closing punctuation.
export function wrapText(text, width) {
    const pieces = text.match(/\p{Script=Han}[，。？！：；、）]*|[^\s\p{Script=Han}]+|\s+/gu);
    const lines = [];
    let current = '';
    for (const piece of pieces) {
        if (textWidth(current + piece.trimEnd()) > width) {
            lines.push(current.trimEnd());
            current = piece.trimStart();
        } else {
            current += piece;
        }
    }
    lines.push(current.trimEnd());
    return lines;
}

// "1) Ana buys ...", with the lines after the first indented to line up with it.
function wrappedProblem(test, index) {
    const number = index + 1 + ') ';
    const indent = ' '.repeat(number.length);
    return wrapText(test.problems[index].text, PAGE_WIDTH - number.length)
        .map((line, i) => (i === 0 ? number : indent) + line);
}

// Where the answer goes on a page with one problem; the space above it is for working.
const ANSWER_LINE = 56;

function buildOnePerPage(test) {
    return test.problems.map((p, i) => {
        const page = [...headerLines(test, ''), ...wrappedProblem(test, i)];
        while (page.length < ANSWER_LINE - 1) {
            page.push('');
        }
        page.push(p.answerLabel + ' ________________ ' + p.answerUnit);
        return page.join('\n');
    }).join('\n\f');
}

function isOnePerPage(test) {
    return findType(test.settings.type).onePerPage === true;
}

export function buildText(test, withAnswers) {
    if (isOnePerPage(test)) {
        if (!withAnswers) {
            return buildOnePerPage(test);
        }
        const answers = test.problems.map((p, i) => [i + 1 + ') ' + p.answer + ' ' + p.answerUnit]);
        return buildPages(test, labelsOf(test).answers, answers);
    }
    return layOut(test, withAnswers).lines.join('\n');
}

// Splits a long working line at its "=" signs so it fits `width`.
function wrapAtEquals(text, width) {
    if (textWidth(text) <= width) {
        return [text];
    }
    const parts = text.split(' = ');
    const lines = [];
    let current = parts[0];
    for (const part of parts.slice(1)) {
        if (textWidth(current + ' = ' + part) <= width) {
            current += ' = ' + part;
        } else {
            lines.push(current);
            current = '= ' + part;
        }
    }
    lines.push(current);
    return lines;
}

// The answer sheet with the working for every problem.
export function buildStepsText(test) {
    const blocks = [];
    for (let i = 0; i < test.problems.length; i++) {
        if (isOnePerPage(test)) {
            const p = test.problems[i];
            const answer = p.answerLabel + ' ' + p.answer + ' ' + p.answerUnit;
            const lines = [...p.steps, answer].flatMap((line) => wrapText(line, PAGE_WIDTH - 3));
            blocks.push([...wrappedProblem(test, i), '', ...lines.map((line) => '   ' + line), '', '']);
            continue;
        }
        const first = problemLine(test, i, true).trimEnd();
        const indent = ' '.repeat(first.indexOf(')') + 2);
        const block = [first];
        for (const step of test.problems[i].steps || []) {
            for (const line of wrapAtEquals(step, PAGE_WIDTH - indent.length)) {
                block.push(indent + line);
            }
        }
        block.push('');
        blocks.push(block);
    }

    return buildPages(test, labelsOf(test).working, blocks);
}

// Puts blocks of lines on as many pages as they need, never splitting a block.
// Pages are separated by a form feed, the plain-text page break.
function buildPages(test, heading, blocks) {
    const labels = labelsOf(test);
    const pages = [];
    let page = headerLines(test, heading);
    for (const block of blocks) {
        if (page.length + block.length > PAGE_LINES) {
            pages.push(page);
            page = [labels.test + ' ' + (test.number || '') + ' - ' + heading + ', ' + labels.page + ' ' + (pages.length + 1), ''];
        }
        page.push(...block);
    }
    pages.push(page);
    return pages.map((lines) => lines.join('\n')).join('\n\f');
}
