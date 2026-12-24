// The page in other languages: no English may be left in anything the page shows.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LANGUAGE_NAMES } from '../js/language.js';
import { LANGUAGES } from '../js/problem-types/word.js';
import { PROBLEM_TYPES, TOPICS } from '../js/problem-types/index.js';
import { TEXTS, translate } from '../js/texts/index.js';
import { TEXTS as HELP_TEXTS } from '../help/texts/index.js';
import { generateTest, buildText, buildStepsText, textWidth } from '../js/worksheet.js';

const CODES = Object.keys(TEXTS);
// What stays the same in every language: units, Roman numerals, unknowns, file type.
const SAME = /^([IVXLCDM]+|km|dm|cm|mm|kg|cl|dl|ml|min|txt|ID|[a-z])$/;

function placeholders(text) {
    return (text.match(/#|\{\d\}/g) || []).length;
}

// Every text must be covered whole: what is left after taking out the listed texts has no words.
function assertTranslated(text, code) {
    const marked = { ...TEXTS[code] };
    const known = Object.keys(marked).sort((x, y) => y.length - x.length)
        .map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replaceAll('#', '\\d+'));
    const rest = text.replace(new RegExp('(?<![A-Za-z\\d])(?:' + known.join('|') + ')(?![A-Za-z\\d])', 'g'), ' ');
    const words = (rest.match(/[A-Za-z]+/g) || []).filter((word) => !SAME.test(word));
    assert.deepEqual(words, [], code + ' has no words for: ' + text);
}

test('every part of the page has the same languages', () => {
    const codes = Object.keys(LANGUAGE_NAMES);
    assert.deepEqual(Object.keys(LANGUAGES), codes);
    assert.deepEqual(Object.keys(HELP_TEXTS), codes);
    assert.deepEqual(['en', ...CODES], codes);
    for (const code of codes) {
        assert.match(readFileSync(new URL('../flags/' + code + '.svg', import.meta.url), 'utf8'), /^<svg /);
    }
});

test('every language has the same texts, with the same numbers in them', () => {
    const wanted = Object.keys(TEXTS[CODES[0]]);
    for (const code of CODES) {
        assert.deepEqual(Object.keys(TEXTS[code]), wanted);
        for (const [english, words] of Object.entries(TEXTS[code])) {
            assert.ok(words.trim() !== '', english);
            assert.equal(placeholders(words), placeholders(english), code + ': ' + english);
        }
    }
});

test('numbers land in the right place', () => {
    assert.equal(translate('3/4 of 20', 'zh'), '20 的 3/4');
    assert.equal(translate('Only 40 problems like these fit on one A4 page. Pick 40 or fewer.', 'de'),
        'Auf eine A4-Seite passen nur 40 solche Aufgaben. Wähle 40 oder weniger.');
    assert.equal(translate('12 + 5', 'de'), '12 + 5');
    assert.equal(translate('Easy', 'en'), 'Easy');
    assert.equal(translate('Easy', undefined), 'Easy');
});

test('the texts of index.html and app.js are translated', () => {
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
    const shown = [
        ...Array.from(html.matchAll(/data-translate>([^<]+)</g), (m) => m[1]),
        ...Array.from(app.matchAll(/(?:say|showError)\('([^']+)'\)/g), (m) => m[1]),
        ...Array.from(app.matchAll(/LOAD_ERROR = '([^']+)'/g), (m) => m[1]),
        ...Array.from(html.matchAll(/placeholder="([^"]+)"/g), (m) => m[1]),
    ];
    assert.ok(shown.length > 25, 'found only ' + shown.length);
    for (const text of shown) {
        assertTranslated(text, 'de');
    }
    // Nothing in the page's HTML may be left without the mark.
    const body = html.slice(html.indexOf('<body>')).replace(/data-translate>[^<]+</g, '><');
    assert.doesNotMatch(body.replace(/<[^>]*>/g, ''), /[A-Za-z]/);
});

test('topic names and hints are translated', () => {
    for (const code of CODES) {
        for (const topic of TOPICS) {
            assertTranslated(topic.name + ' ' + topic.hint, code);
        }
    }
});

test('names, labels and hints of every type are translated', () => {
    for (const type of PROBLEM_TYPES) {
        // A hint may depend on the settings: then every one it can give.
        const hints = typeof type.answerHint === 'function' ? allSettings(type).map((settings) => type.answerHint(settings))
            : [type.answerHint || ''];
        const shown = [type.name, ...new Set(hints)];
        for (const field of type.fields) {
            shown.push(field.label, ...(field.options || []).flatMap((option) => [option.label, option.hint]));
        }
        for (const text of shown) {
            assertTranslated(text, 'de');
        }
    }
});

test('error messages are translated', () => {
    const base = { count: 5, difficulty: 'easy' };
    const wrong = [
        { ...base, type: 'units', quantity: 'length', count: 0 },
        { ...base, type: 'simple', operations: [], digitsLeft: 2, digitsRight: 2 },
        { ...base, type: 'simple', operations: ['add'], digitsLeft: 9, digitsRight: 2 },
        { ...base, type: 'simple', operations: ['div'], digitsLeft: 1, digitsRight: 1, difficulty: 'hard', count: 200 },
        { ...base, type: 'expressions', operations: [], brackets: '0' },
        { ...base, type: 'expressions', operations: ['^'], brackets: '0' },
        { ...base, type: 'expressions', operations: ['+'], brackets: '1' },
        { ...base, type: 'expressions', operations: ['x'], brackets: '1' },
        { ...base, type: 'expressions', operations: ['+', 'x'], brackets: '3' },
        { ...base, type: 'expressions', operations: ['+', 'x'], brackets: '2', operationCount: '3' },
        { ...base, type: 'expressions', operations: ['x'], brackets: '0', operationCount: '5' },
        { ...base, type: 'equations', operations: [':'], brackets: '0', operationCount: '4' },
        { ...base, type: 'equations', operations: ['+', '-', 'x', ':'], brackets: '3', difficulty: 'hard', count: 150 },
        { ...base, type: 'missing', operations: [] },
        ...['easy', 'medium', 'hard', 'extra'].map((difficulty) => ({ ...base, type: 'word', language: 'en', difficulty, count: 9999 })),
    ];
    for (const settings of wrong) {
        const type = PROBLEM_TYPES.find((t) => t.id === settings.type);
        const error = type.validate(settings) || generateTest(settings).error;
        assert.ok(error, JSON.stringify(settings));
        assertTranslated(error, 'de');
    }
});

// Every combination of the choices, with several operations picked.
function allSettings(type) {
    let all = [{ type: type.id, count: 12 }];
    for (const field of type.fields) {
        const values = field.options && field.kind === 'choice' ? field.options.map((o) => o.value) : [field.default];
        if (field.kind === 'multi') {
            values.push(field.options.map((o) => o.value), ...field.options.slice(0, 4).map((o) => [o.value]));
        }
        all = all.flatMap((settings) => values.map((value) => ({ ...settings, [field.name]: value })));
    }
    return all.filter((settings) => type.validate(settings) === '');
}

for (const type of PROBLEM_TYPES.filter((t) => !t.onePerPage)) {
    test(`${type.id}: titles, problems and working are translated, and the sheets fit A4`, () => {
        for (const settings of allSettings(type)) {
            const english = generateTest(settings).test;
            if (!english) {
                continue;
            }
            for (const text of [english.title, ...english.problems.flatMap((p) => [p.text, ...p.steps])]) {
                assertTranslated(text, 'de');
            }
        }
        for (const language of CODES) {
            const settings = { ...allSettings(type).at(-1), language };
            const sheet = generateTest(settings).test;
            assert.equal(sheet.labels, LANGUAGES[language].labels);
            const pages = [buildText(sheet, false), buildText(sheet, true), ...buildStepsText(sheet).split('\n\f')];
            for (const page of pages) {
                const lines = page.split('\n');
                assert.ok(lines.length <= 60, language + ' took ' + lines.length + ' lines');
                for (const line of lines) {
                    assert.ok(textWidth(line) <= 80, 'too wide: ' + line);
                }
            }
        }
    });
}
