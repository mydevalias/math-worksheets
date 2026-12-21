import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS } from '../help/topics.js';
import { TEXTS } from '../help/texts/index.js';
import { findType } from '../js/problem-types/index.js';

// Every text with its place, e.g. ['topics.roman.watch', 'Never write ...']
function allTexts(value, path = '') {
    if (typeof value === 'string') {
        return [[path, value]];
    }
    return Object.entries(value).flatMap(([key, inner]) => allTexts(inner, path ? path + '.' + key : key));
}

for (const [code, text] of Object.entries(TEXTS)) {
    test(`help in ${code} has every text`, () => {
        const paths = (t) => allTexts(t).map(([path]) => path).sort();
        assert.deepEqual(paths(text), paths(TEXTS.en));
        for (const [path, words] of allTexts(text)) {
            assert.ok(words.trim() !== '', path + ' is empty');
        }
        assert.deepEqual(Object.keys(text.topics).sort(), TOPICS.map((t) => t.id).sort());
        for (const topic of TOPICS) {
            const lengths = text.topics[topic.id].examples.map((sentences) => sentences.length);
            assert.deepEqual(lengths, topic.examples.map((example) => example.lines.length), topic.id);
        }
    });
}

function valueOf(expression) {
    const code = expression.replace(/x/g, '*').replace(/:/g, '/').replace(/√(\d+)/g, '$1**0.5')
        .replace(/²/g, '**2').replace(/³/g, '**3').replace(/[[{]/g, '(').replace(/[\]}]/g, ')');
    assert.match(code, /^[\d\s()+\-*/.]+$/, expression);
    return Function('return ' + code)();
}

test('the sums in the help are right', () => {
    let checked = 0;
    for (const topic of TOPICS) {
        for (const line of [...topic.examples.flatMap((example) => example.lines), topic.watch]) {
            const parts = line.replace('20 - a = 8   ', '').replace(/^a( x 3)? = /, '').split(' = ');
            if (parts.length < 2 || /[IVXr]/.test(line)) {
                continue;
            }
            assert.equal(new Set(parts.map(valueOf)).size, 1, line);
            checked++;
        }
    }
    assert.ok(checked >= 15, 'only ' + checked + ' lines checked');
    assert.equal(valueOf(TOPICS[0].examples[0].problem), 6);
    assert.equal(valueOf(TOPICS[0].examples[1].problem), 10);
});

test('practice problems have a solution without English words', () => {
    for (const topic of TOPICS) {
        const type = findType(topic.id);
        assert.equal(type.validate(topic.tryIt), '');
        for (let i = 0; i < 50; i++) {
            const problem = type.makeProblem(topic.tryIt, {});
            const working = topic.working ? topic.working(problem) : problem.steps;
            assert.ok(working.length > 0);
            assert.doesNotMatch(working.join(' '), /[a-z]{2,}/, topic.id);
        }
    }
});
