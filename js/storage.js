// Saved tests live in the browser's localStorage, keyed by test ID. Each also has
// a short number (1, 2, 3...) that is easy to type; the ID makes sure it is the same test.

import { simpleType } from './problem-types/simple.js';

const STORAGE_KEY = 'math-worksheets';
const LAST_NUMBER_KEY = 'math-worksheets-last-number';

// Tests saved before problem types existed stored { a, b, result } and had no title.
function upgradeOldTest(test) {
    if (test.title) {
        return test;
    }
    const { operation } = test.settings;
    const settings = Object.assign({ type: 'simple', operations: [operation] }, test.settings);
    const sign = simpleType.signOf(operation);
    const problems = test.problems.map((p) => ({ text: p.a + ' ' + sign + ' ' + p.b, answer: p.result }));
    return Object.assign({}, test, {
        title: simpleType.title(settings),
        settings: settings,
        problems: problems,
    });
}

export function loadAllTests() {
    let raw;
    try {
        raw = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
        console.warn('Could not read saved tests:', e);
        return {};
    }
    if (!raw) {
        return {};
    }
    let saved;
    try {
        saved = JSON.parse(raw);
    } catch (e) {
        console.warn('Saved tests are not valid JSON, ignoring them:', e);
        return {};
    }
    const tests = {};
    for (const id of Object.keys(saved)) {
        tests[id] = upgradeOldTest(saved[id]);
    }
    if (numberOldTests(tests)) {
        writeAllTests(tests);
    }
    return tests;
}

function largestNumber(tests) {
    let largest = 0;
    for (const test of Object.values(tests)) {
        largest = Math.max(largest, test.number || 0);
    }
    return largest;
}

// Tests saved before numbers existed get the next ones, oldest first. True when any did.
function numberOldTests(tests) {
    const unnumbered = Object.values(tests).filter((test) => !test.number);
    unnumbered.sort((x, y) => (x.date < y.date ? -1 : 1));
    let next = largestNumber(tests) + 1;
    for (const test of unnumbered) {
        test.number = next++;
    }
    return unnumbered.length > 0;
}

function writeAllTests(tests) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tests));
    } catch (e) {
        // Storage full or blocked: the test still works on the page, it just isn't remembered.
        console.warn('Could not save tests:', e);
    }
}

// Gives a new test the number after the largest ever given, then saves it. A deleted
// test's number is not given again: the counter is kept beside the tests.
export function saveNewTest(test) {
    const all = loadAllTests();
    const numbered = Object.assign({}, test, { number: Math.max(largestNumber(all), lastNumber()) + 1 });
    all[numbered.id] = numbered;
    writeAllTests(all);
    rememberLastNumber(numbered.number);
    return numbered;
}

// By its number ("12") or its ID; undefined when this browser has no such test.
export function findTest(text) {
    const wanted = text.trim();
    const all = loadAllTests();
    if (/^\d+$/.test(wanted)) {
        return Object.values(all).find((test) => test.number === Number(wanted));
    }
    return all[wanted];
}

function lastNumber() {
    try {
        return Number(localStorage.getItem(LAST_NUMBER_KEY)) || 0;
    } catch (e) {
        return 0;
    }
}

function rememberLastNumber(number) {
    try {
        localStorage.setItem(LAST_NUMBER_KEY, String(number));
    } catch (e) {
        console.warn('Could not save the test number:', e);
    }
}

export function saveTest(test) {
    const all = loadAllTests();
    all[test.id] = test;
    writeAllTests(all);
}

export function deleteTest(id) {
    const all = loadAllTests();
    delete all[id];
    writeAllTests(all);
}
