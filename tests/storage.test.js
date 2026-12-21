import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { generateTest, buildText } from '../js/worksheet.js';
import { loadAllTests, saveNewTest, findTest } from '../js/storage.js';

// The browser's localStorage, kept in a Map.
function fakeStorage() {
    const items = new Map();
    return {
        getItem: (key) => (items.has(key) ? items.get(key) : null),
        setItem: (key, value) => items.set(key, String(value)),
    };
}

function newTest() {
    return generateTest({ type: 'expressions', count: 3, operations: ['+'], brackets: '0', difficulty: 'easy' }).test;
}

beforeEach(() => {
    globalThis.localStorage = fakeStorage();
});

test('new tests are numbered 1, 2, 3', () => {
    const numbers = [];
    for (let i = 0; i < 3; i++) {
        numbers.push(saveNewTest(newTest()).number);
    }
    assert.deepEqual(numbers, [1, 2, 3]);
});

test('a test opens by its number or by its ID', () => {
    saveNewTest(newTest());
    const second = saveNewTest(newTest());

    assert.equal(findTest('2').id, second.id);
    assert.equal(findTest(' 2 ').id, second.id);
    assert.equal(findTest(second.id).number, 2);
    assert.equal(findTest('7'), undefined);
});

test('a deleted number is not given again', () => {
    saveNewTest(newTest());
    const second = saveNewTest(newTest());
    const all = loadAllTests();
    delete all[second.id];
    localStorage.setItem('math-worksheets', JSON.stringify(all));

    assert.equal(saveNewTest(newTest()).number, 3);
});

test('tests saved before numbers existed are numbered by date', () => {
    const older = Object.assign(newTest(), { date: '2026-01-01 10:00' });
    const newer = Object.assign(newTest(), { date: '2026-02-01 10:00' });
    localStorage.setItem('math-worksheets', JSON.stringify({ [newer.id]: newer, [older.id]: older }));

    assert.equal(findTest(older.id).number, 1);
    assert.equal(findTest(newer.id).number, 2);
    assert.equal(saveNewTest(newTest()).number, 3);
});

test('the printed sheet shows the number next to the ID', () => {
    const saved = saveNewTest(newTest());
    assert.ok(buildText(saved, false).includes('Test 1    ID: ' + saved.id));
});

test('a test saved before problem types existed still opens', () => {
    const old = {
        id: 'old-one', date: '2026-01-02 10:00', typed: [], score: null,
        settings: { operation: 'sub', digitsLeft: 3, digitsRight: 2, difficulty: 'easy', count: 1 },
        problems: [{ a: 382, b: 47, result: 335 }],
    };
    localStorage.setItem('math-worksheets', JSON.stringify({ 'old-one': old }));
    const opened = findTest('old-one');
    assert.equal(opened.title, 'Subtraction - 3 digits - 2 digits (easy)');
    assert.match(buildText(opened, true), /382 - 47 = 335/);
});
