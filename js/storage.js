// Saved tests live in the browser's localStorage, keyed by test ID.

import { simpleType } from './problem-types/simple.js';

const STORAGE_KEY = 'math-worksheets';

// Tests saved before problem types existed stored { a, b, result } and had no title.
function upgradeOldTest(test) {
    if (test.title) {
        return test;
    }
    const settings = Object.assign({ type: 'simple' }, test.settings);
    const sign = simpleType.signOf(settings.operation);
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
    return tests;
}

function writeAllTests(tests) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tests));
    } catch (e) {
        // Storage full or blocked: the test still works on the page, it just isn't remembered.
        console.warn('Could not save tests:', e);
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
