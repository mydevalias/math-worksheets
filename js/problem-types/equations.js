// Equations: an order-of-operations expression with one number hidden as `a`,
// e.g. 3 x a + 5 = 26. The unknown is `a` because `x` is the multiplication sign.
// Built in expression-builder.js; the hidden number is never a square, cube or root,
// and it sits deeper (more steps to undo) in harder equations.
// Only one `a` works: every step is worth at least 1, so nothing multiplies or
// divides `a` away and each step changes when `a` does (the tests try other values).

import { validateExpressionSettings, makeExpressionProblem } from './expression-builder.js';
import { EXPRESSION_FIELDS, expressionTitle } from './expressions.js';

// So that the equation, "a =" and the answer blank fit on one 80-character line.
const MAX_TEXT_LENGTH = 56;

export const equationsType = {
    id: 'equations',
    name: 'Equations (find a)',
    fields: EXPRESSION_FIELDS,

    validate: validateExpressionSettings,

    title(settings) {
        return 'Equations - ' + expressionTitle(settings);
    },

    makeProblem(settings, sheet) {
        return makeExpressionProblem(settings, sheet, MAX_TEXT_LENGTH, true);
    },
};
