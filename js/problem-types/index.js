// Every problem type the page offers. To add one, write a file like simple.js
// (id, name, fields, validate, title, makeProblem) and list it here.
// makeProblem(settings, sheet) returns { text, answer } and may add: steps (lines of
// working), difficulty (easier first), unknown, answerUnit; `answerHint` on the type
// says how to write answers that are not plain numbers, and `oneColumn` keeps the page
// to one problem per line.
// Word problems also use: onePerPage (a printed page for each problem), defaultCount,
// loadSheet(settings, count) (loads the problems first, and gives the `sheet` for
// makeProblem), labels(settings) (the sheet's words in another language), and
// answerLabel on a problem ("Answer:", as a question in words does not end in "=").

import { simpleType } from './simple.js';
import { missingType } from './missing.js';
import { expressionsType } from './expressions.js';
import { equationsType } from './equations.js';
import { remainderType } from './remainder.js';
import { fractionsType } from './fractions.js';
import { roundingType } from './rounding.js';
import { compareType } from './compare.js';
import { patternsType } from './patterns.js';
import { unitsType } from './units.js';
import { romanType } from './roman.js';
import { wordType } from './word.js';

export const PROBLEM_TYPES = [
    simpleType, missingType, expressionsType, equationsType,
    remainderType, fractionsType, roundingType, compareType, patternsType, unitsType, romanType, wordType,
];

export function findType(id) {
    return PROBLEM_TYPES.find((type) => type.id === id);
}
