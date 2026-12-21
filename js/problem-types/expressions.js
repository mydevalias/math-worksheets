// Order of operations with brackets, e.g. {[(12 + 8) : 4 + 3] x 2 - 5} : 3
// How the problems are built is in expression-builder.js.

import { validateExpressionSettings, makeExpressionProblem } from './expression-builder.js';

// So that one problem with its number and answer blank fits on one 80-character line.
const MAX_TEXT_LENGTH = 60;

const BRACKET_LABELS = ['No brackets', '( )', '( ) [ ]', '( ) [ ] { }'];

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
    return BRACKET_LABELS[Number(settings.brackets)] + ' - ' + operationNames(settings) +
        ' (' + settings.difficulty + ')';
}

export const expressionsType = {
    id: 'expressions',
    name: 'Order of operations with brackets',
    oneColumn: true,
    fields: EXPRESSION_FIELDS,

    validate: validateExpressionSettings,

    title(settings) {
        return 'Order of operations - ' + expressionTitle(settings);
    },

    makeProblem(settings, sheet) {
        return makeExpressionProblem(settings, sheet, MAX_TEXT_LENGTH, false);
    },
};
