import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { generateTest, buildText, buildStepsText, wrapText } from '../js/worksheet.js';
import { wordType, loadWordProblem, HOW_MANY, LANGUAGES } from '../js/problem-types/word.js';

const CODES = Object.keys(LANGUAGES);
const LEVELS = Object.keys(HOW_MANY);

async function makeTest(settings) {
    return generateTest(settings, await wordType.loadSheet(settings, settings.count));
}

function numbersIn(text) {
    return new Set((text.match(/\d+/g) || []).map(Number));
}

for (const level of LEVELS) {
    test(`word problems ${level}: every file is right in every language`, async () => {
        const files = readdirSync(new URL('../js/word-problems/' + level, import.meta.url));
        assert.equal(files.length, HOW_MANY[level]);
        const texts = new Set();
        for (let number = 1; number <= HOW_MANY[level]; number++) {
            const problem = await loadWordProblem(level, number);
            const place = level + '/' + number;

            const known = numbersIn(problem.en.text);
            for (const sum of problem.sums) {
                const [expression, result] = sum.split(' = ');
                assert.match(expression, /^\d+( [+\-x:] \d+)+$/, place);
                const value = Function('return ' + expression.replace(/x/g, '*').replace(/:/g, '/'))();
                assert.equal(value, Number(result), place + ' | ' + sum);
                // Numbers come from the text or an earlier sum; 2 to 5 may be a word there
                // (twice, a third, one fifth), and 60 is minutes in an hour.
                for (const n of numbersIn(expression)) {
                    assert.ok(known.has(n) || (n >= 2 && n <= 5) || n === 60, place + ': where is ' + n + ' from?');
                }
                known.add(Number(result));
            }

            assert.deepEqual(Object.keys(problem), ['sums', ...CODES], place);
            for (const code of CODES) {
                const { text, steps, unit } = problem[code];
                assert.ok(text && unit, place + ' ' + code);
                assert.equal(steps.length, problem.sums.length, place + ' ' + code);
                assert.ok(steps.every((step) => step && !/[:：]$/.test(step)), place + ' ' + code);
                // Same numbers in every language ("week 1" may be "first week").
                const difference = numbersIn(text).symmetricDifference(numbersIn(problem.en.text));
                difference.delete(1);
                assert.equal(difference.size, 0, place + ' ' + code + ': ' + [...difference]);
            }
            assert.doesNotMatch(JSON.stringify(problem.ro), /[şţŞŢ]/, place + ': ş and ţ must be ș and ț');
            texts.add(problem.en.text);
        }
        assert.equal(texts.size, HOW_MANY[level], 'a problem is there twice');
    });
}

for (const code of CODES) {
    test(`word problems in ${code}: one A4 page each, and working that fits`, async () => {
        for (const difficulty of LEVELS) {
            const { test: sheet, error } = await makeTest({ type: 'word', count: HOW_MANY[difficulty], language: code, difficulty });
            assert.equal(error, undefined);
            assert.equal(new Set(sheet.problems.map((p) => p.text)).size, HOW_MANY[difficulty]);

            const pages = buildText(sheet, false).split('\f');
            assert.equal(pages.length, sheet.problems.length);
            const plain = (text) => text.replace(/\s+/g, '');
            pages.forEach((page, i) => {
                const p = sheet.problems[i];
                assert.ok(plain(page).includes(plain(p.text)), p.text);
                assert.ok(page.trimEnd().endsWith('____ ' + p.answerUnit));
                assert.ok(!plain(page).includes(plain(p.steps[1])), 'the working is on the test');
            });
            const working = buildStepsText(sheet).split('\f');
            for (const p of sheet.problems) {
                assert.ok(working.some((page) => page.includes(p.steps.at(-1).trim()) && page.includes(p.answerLabel + ' ' + p.answer + ' ' + p.answerUnit)));
            }
            for (const page of [...pages, ...working, buildText(sheet, true)]) {
                assert.ok(page.trimEnd().split('\n').length <= 60);
                // Marks on Hindi letters (Mn) take no room of their own.
                assert.ok(page.split('\n').every((line) => line.replace(/\p{Mn}/gu, '').length <= 80));
            }
        }
    });
}

test('word problems are picked at random, and too many are refused', async () => {
    const settings = { type: 'word', count: 1, language: 'ro', difficulty: 'easy' };
    const picked = new Set();
    for (let i = 0; i < 40; i++) {
        picked.add((await makeTest(settings)).test.problems[0].text);
    }
    assert.ok(picked.size > 10, 'only ' + picked.size + ' different');
    assert.match((await makeTest({ ...settings, count: 35 })).error, /^There are 34 easy word problems/);
});

test('long texts are wrapped between words; Chinese counts double', () => {
    assert.deepEqual(wrapText('one two three', 7), ['one two', 'three']);
    assert.deepEqual(wrapText('一二三四，五', 8), ['一二三', '四，五']);
});
