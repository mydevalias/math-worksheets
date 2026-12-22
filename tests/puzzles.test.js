import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { generateTest, buildText, buildStepsText, MAX_PROBLEMS, isCorrect } from '../js/worksheet.js';
import { puzzlesType, loadPuzzle } from '../js/problem-types/puzzles.js';
import { LANGUAGES } from '../js/problem-types/word.js';
import { PUZZLES } from '../js/puzzles/index.js';

const CODES = Object.keys(LANGUAGES);
const LEVELS = Object.keys(PUZZLES).filter((level) => PUZZLES[level].length > 0);

test('every puzzle file has an answer and the same parts in every language', async () => {
    const texts = new Set();
    for (const id of Object.values(PUZZLES).flat()) {
        const puzzle = await loadPuzzle(id);
        assert.deepEqual(Object.keys(puzzle), ['answer', ...CODES], id);
        assert.equal(typeof puzzle.answer, 'number', id);
        for (const code of CODES) {
            const { text, unit, steps } = puzzle[code];
            assert.ok(text && unit && steps.length > 0, id + ' ' + code);
            assert.equal(steps.length, puzzle.en.steps.length, id + ' ' + code);
            // The solution ends with the answer.
            assert.match(steps.at(-1).replace(/(\d),(\d)/g, '$1.$2'), new RegExp('(^|\\D)' + String(puzzle.answer).replace('.', '\\.') + '(\\D|$)'), id + ' ' + code);
            texts.add(text);
        }
        assert.doesNotMatch(JSON.stringify(puzzle.ro), /[şţŞŢ]/, id + ': ş and ţ must be ș and ț');
    }
    assert.equal(texts.size, Object.values(PUZZLES).flat().length * CODES.length, 'a text is there twice');
});

test('the puzzle index lists every file, once', () => {
    const files = readdirSync(new URL('../js/puzzles/problems', import.meta.url)).map((name) => name.replace('.js', ''));
    assert.deepEqual(Object.values(PUZZLES).flat().sort(), files.sort());
});

for (const code of CODES) {
    test(`brain teasers in ${code}: one A4 page each, and a solution that fits`, async () => {
        for (const difficulty of LEVELS) {
            const ids = PUZZLES[difficulty];
            for (let i = 0; i < ids.length; i += MAX_PROBLEMS) {
                const waiting = await Promise.all(ids.slice(i, i + MAX_PROBLEMS).map(loadPuzzle));
                const settings = { type: 'puzzles', language: code, difficulty, count: waiting.length };
                const { test: sheet, error } = generateTest(settings, { waiting });
                assert.equal(error, undefined);
                const pages = buildText(sheet, false).split('\f');
                assert.equal(pages.length, sheet.problems.length);
                const working = buildStepsText(sheet);
                for (const p of sheet.problems) {
                    assert.ok(isCorrect(p, String(p.answer)));
                    assert.ok(working.includes(p.answerLabel + ' ' + p.answer + ' ' + p.answerUnit));
                }
                for (const page of [...pages, ...working.split('\f'), ...buildText(sheet, true).split('\f')]) {
                    assert.ok(page.trimEnd().split('\n').length <= 60);
                    // Marks on Hindi letters (Mn) take no room of their own.
                    assert.ok(page.split('\n').every((line) => line.replace(/\p{Mn}/gu, '').length <= 80), page);
                }
            }
        }
    });
}

test('brain teasers: too many are refused', () => {
    const settings = { type: 'puzzles', language: 'en', difficulty: LEVELS[0] };
    const available = PUZZLES[LEVELS[0]].length;
    assert.equal(puzzlesType.validate({ ...settings, count: available }), '');
    assert.match(puzzlesType.validate({ ...settings, count: available + 1 }), /^There are \d+ .* brain teasers/);
});

test('a decimal answer may be typed with a comma', () => {
    assert.ok(isCorrect({ answer: 2.5 }, '2,5'));
    assert.ok(isCorrect({ answer: 2.5 }, '2.5'));
    assert.ok(!isCorrect({ answer: 25 }, '2,5'));
});
