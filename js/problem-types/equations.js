// Equations: an order-of-operations expression with one number hidden as `a`,
// e.g. 3 x a + 5 = 26. The expression is built as in expressions.js, so every
// step is a whole number; the hidden number is never inside a square, cube or root.
// Only one `a` works: no number or bracket there is 0, so nothing multiplies or
// divides `a` away (the tests try every other a).

import { pickOne } from '../random.js';
import { EXPRESSION_FIELDS, validateExpression, expressionTitle, makeExpression } from './expressions.js';

const UNKNOWN = 'a';

// So that the equation, "a =" and the answer blank fit on one 80-character line.
const MAX_EXPRESSION_LENGTH = 52;

// The plain numbers of the text: { start, end, value }, leaving out roots, squares and cubes.
function plainNumbers(text) {
    const numbers = [];
    for (const match of text.matchAll(/\d+/g)) {
        const start = match.index;
        const end = start + match[0].length;
        if (text[start - 1] !== '√' && text[end] !== '²' && text[end] !== '³') {
            numbers.push({ start, end, value: Number(match[0]) });
        }
    }
    return numbers;
}

export const equationsType = {
    id: 'equations',
    name: 'Equations (find a)',
    fields: EXPRESSION_FIELDS,

    validate: validateExpression,

    title(settings) {
        return 'Equations - ' + expressionTitle(settings);
    },

    makeProblem(settings) {
        for (let attempt = 0; attempt < 200; attempt++) {
            const expression = makeExpression(settings, MAX_EXPRESSION_LENGTH);
            if (expression === null) {
                return null;
            }
            const numbers = plainNumbers(expression.text);
            if (numbers.length === 0) {
                continue;
            }
            const hidden = pickOne(numbers);
            const before = expression.text.slice(0, hidden.start);
            const after = expression.text.slice(hidden.end);
            return { text: before + UNKNOWN + after + ' = ' + expression.value, answer: hidden.value, unknown: UNKNOWN };
        }
        return null;
    },
};
