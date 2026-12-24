// Order of operations with brackets, e.g. {[(12 + 8) : 4 + 3] x 2 - 5} : 3
// How the problems are built is in expression-builder.js.

import { validateExpressionSettings, makeExpressionProblem, fixedOperationCount } from './expression-builder.js';

// So that one problem with its number and answer blank fits on one 80-character line.
const MAX_TEXT_LENGTH = 60;

const BRACKET_LABELS = ['no brackets', '( )', '( ) [ ]', '( ) [ ] { }'];

// The settings shared with equations.js.
export const EXPRESSION_FIELDS = [
    {
        name: 'operations', label: 'Operations (pick one or more)', kind: 'multi', default: ['+', '-', 'x', ':'],
        options: [
            { value: '+', label: '+', hint: 'Addition' },
            { value: '-', label: '-', hint: 'Subtraction' },
            { value: 'x', label: 'x', hint: 'Multiplication' },
            { value: ':', label: ':', hint: 'Division' },
            { value: '^', label: 'n² n³', hint: 'Squares and cubes' },
            { value: '√', label: '√', hint: 'Square roots' },
        ],
    },
    {
        name: 'brackets', label: 'Brackets', kind: 'choice', default: '1',
        options: [
            { value: '0', label: 'None', hint: 'order of operations only' },
            { value: '1', label: '( )', hint: 'round' },
            { value: '2', label: '( ) [ ]', hint: 'round and square' },
            { value: '3', label: '( ) [ ] { }', hint: 'round, square and curly' },
        ],
    },
    {
        // Counts only + - x :, not squares, cubes or roots. Mixed: as many as the difficulty gives.
        name: 'operationCount', label: 'Operations per problem', kind: 'choice', default: 'mixed',
        options: [
            { value: 'mixed', label: 'Mixed', hint: 'set by the difficulty' },
            { value: '2', label: '2', hint: '2 + 3 x 4' },
            { value: '3', label: '3', hint: '2 + 3 x 4 - 5' },
            { value: '4', label: '4', hint: '2 + 3 x 4 - 6 : 2' },
            { value: '5', label: '5', hint: '2 + 3 x 4 - 6 : 2 + 1' },
            { value: '6', label: '6', hint: '2 + 3 x 4 - 6 : 2 + 1 x 5' },
        ],
    },
    {
        name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
        options: [
            { value: 'easy', label: 'Easy', hint: 'times tables, numbers up to 20, results up to 100' },
            { value: 'medium', label: 'Medium', hint: 'numbers up to 100, results up to 1 000' },
            { value: 'hard', label: 'Hard', hint: 'numbers up to 500, results up to 10 000' },
        ],
    },
];

// The buttons show n² n³ for squares and cubes; the title should too.
function operationNames(settings) {
    return settings.operations.map((op) => (op === '^' ? 'n²' : op)).join(' ');
}

export function expressionTitle(settings) {
    let details = settings.difficulty;
    const count = fixedOperationCount(settings);
    if (count !== null) {
        details += ', ' + count + ' operations';
    }
    return BRACKET_LABELS[Number(settings.brackets)] + ' - ' + operationNames(settings) +
        ' (' + details + ')';
}

// ---------- Put in the brackets ----------
// "3 + 4 x 5 = 35" -> "(3 + 4) x 5": one pair of brackets, and only one place for it works.

// "3 + 4 x 5" -> numbers [3, 4, 5] and signs ['+', 'x']
function readFlat(text) {
    const parts = text.split(' ');
    return { numbers: parts.filter((_, i) => i % 2 === 0).map(Number), signs: parts.filter((_, i) => i % 2 === 1) };
}

function isProductSign(sign) {
    return sign === 'x' || sign === ':';
}

// x and : first, then + and -, left to right. Divisions may come out as fractions here:
// those placements are simply not the answer.
function evaluateFlat(numbers, signs) {
    const terms = [numbers[0]];
    const termSigns = [];
    for (let i = 0; i < signs.length; i++) {
        if (signs[i] === 'x') {
            terms[terms.length - 1] *= numbers[i + 1];
        } else if (signs[i] === ':') {
            terms[terms.length - 1] /= numbers[i + 1];
        } else {
            terms.push(numbers[i + 1]);
            termSigns.push(signs[i]);
        }
    }
    let value = terms[0];
    for (let i = 0; i < termSigns.length; i++) {
        value = termSigns[i] === '+' ? value + terms[i + 1] : value - terms[i + 1];
    }
    return value;
}

// The value with brackets around numbers first..last.
function evaluateWithBrackets({ numbers, signs }, first, last) {
    const inside = evaluateFlat(numbers.slice(first, last + 1), signs.slice(first, last));
    return evaluateFlat([...numbers.slice(0, first), inside, ...numbers.slice(last + 1)],
        [...signs.slice(0, first), ...signs.slice(last)]);
}

// Every place one pair of brackets can go (around two or more numbers, not all of them)
// that gives `value`, as [first, last].
export function bracketPlacesFor(text, value) {
    const flat = readFlat(text);
    const places = [];
    for (let first = 0; first < flat.numbers.length; first++) {
        for (let last = first + 1; last < flat.numbers.length; last++) {
            if (first === 0 && last === flat.numbers.length - 1) {
                continue;
            }
            if (Math.abs(evaluateWithBrackets(flat, first, last) - value) < 1e-9) {
                places.push([first, last]);
            }
        }
    }
    return places;
}

// Without its brackets a problem may show x 1, : 1 or 12 : 12, as in 5168 : (1 + 1):
// those look silly, so such problems are skipped.
function looksSilly({ numbers, signs }) {
    return signs.some((sign, i) => isProductSign(sign) &&
        (numbers[i + 1] === 1 || (sign === 'x' && numbers[i] === 1) || (sign === ':' && numbers[i] === numbers[i + 1])));
}

// The settings the expression is built with: one pair of brackets, no squares or roots.
function bracketTaskSettings(settings) {
    return { ...settings, brackets: '1' };
}

// The line holds the number, the problem, its result, the arrow and the answer, which is
// the problem again with brackets: "10) 16 - 3 + 3 x 2 = 7 → 16 - (3 + 3 x 2)" in 80 characters.
const MAX_BRACKETS_ANSWER = 31;

function makeBracketTask(settings, sheet) {
    for (let attempt = 0; attempt < 50; attempt++) {
        const made = makeExpressionProblem(bracketTaskSettings(settings), sheet, MAX_BRACKETS_ANSWER, false);
        if (made === null) {
            return null;
        }
        const flatText = made.text.replace(/[()]/g, '');
        const places = bracketPlacesFor(flatText, made.answer);
        // Exactly one place works, and without brackets the result is different.
        const flat = readFlat(flatText);
        if (places.length !== 1 || looksSilly(flat) || Math.abs(evaluateFlat(flat.numbers, flat.signs) - made.answer) < 1e-9) {
            continue;
        }
        return {
            text: flatText + ' = ' + made.answer,
            prompt: '→',
            answer: made.text,
            steps: made.steps,
            difficulty: made.difficulty,
        };
    }
    return null;
}

// What to do with the expressions: work them out, or put in the brackets.
const TASK_FIELD = {
    name: 'task', label: 'Task', kind: 'choice', default: 'solve',
    options: [
        { value: 'solve', label: '(3 + 4) x 5 =', hint: 'work it out' },
        { value: 'brackets', label: '3 + 4 x 5 = 35', hint: 'put in the brackets' },
    ],
};

// Putting in the brackets always takes one pair, so the bracket choice is hidden then.
const BRACKETS_FOR_SOLVING = { field: 'task', values: ['solve'] };

export const expressionsType = {
    id: 'expressions',
    name: 'Order of operations with brackets',
    oneColumn: true,
    fields: [TASK_FIELD, ...EXPRESSION_FIELDS.map((field) => (field.name === 'brackets' ? { ...field, showWhen: BRACKETS_FOR_SOLVING } : field))],

    answerHint(settings) {
        return settings.task === 'brackets' ? 'Write the problem again with one pair of brackets, e.g. (3 + 4) x 5' : '';
    },

    validate(settings) {
        if (settings.task === undefined || settings.task === 'solve') {
            return validateExpressionSettings(settings);
        }
        if (settings.task !== 'brackets') {
            return 'Unknown task.';
        }
        if (settings.operations.some((op) => op === '^' || op === '√')) {
            return 'Putting in the brackets works with + - x : only.';
        }
        const ops = settings.operations;
        if (!ops.some((op) => op === '+' || op === '-') || !ops.some((op) => op === 'x' || op === ':')) {
            return 'Putting in the brackets needs + or - and x or : as well, or the brackets change nothing.';
        }
        if (settings.difficulty === 'hard' && settings.operationCount === '6') {
            return 'On hard, putting in the brackets takes at most 5 operations: longer problems do not fit on a line.';
        }
        return validateExpressionSettings(bracketTaskSettings(settings));
    },

    title(settings) {
        if (settings.task === 'brackets') {
            return 'Put in the brackets - ' + expressionTitle(bracketTaskSettings(settings));
        }
        return 'Order of operations - ' + expressionTitle(settings);
    },

    makeProblem(settings, sheet) {
        if (settings.task === 'brackets') {
            return makeBracketTask(settings, sheet);
        }
        return makeExpressionProblem(settings, sheet, MAX_TEXT_LENGTH, false);
    },
};
