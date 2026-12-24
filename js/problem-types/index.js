// Every problem type the page offers. To add one, write a file like simple.js
// (id, name, fields, validate, title, makeProblem) and list it here.
// makeProblem(settings, sheet) returns { text, answer } and may add: steps (lines of
// working), difficulty (easier first), unknown, answerUnit, prompt (instead of "="); `answerHint` on the type
// (a text, or a function of the settings) says how to write answers that are not plain numbers, and `oneColumn` keeps the page
// to one problem per line.
// signedAnswers: answers may be negative (the answer boxes then get a keyboard with a minus).
// Word problems also use: onePerPage (a printed page for each problem), defaultCount,
// loadSheet(settings, count) (loads the problems first, and gives the `sheet` for
// makeProblem), and answerLabel on a problem ("Answer:", as a question in words does not end in "=").

import { simpleType } from './simple.js';
import { tablesType } from './tables.js';
import { addingType } from './adding.js';
import { tensType } from './tens.js';
import { negativesType } from './negatives.js';
import { missingType } from './missing.js';
import { expressionsType } from './expressions.js';
import { equationsType } from './equations.js';
import { remainderType } from './remainder.js';
import { fractionsType } from './fractions.js';
import { percentType } from './percent.js';
import { decimalsType } from './decimals.js';
import { roundingType } from './rounding.js';
import { compareType } from './compare.js';
import { patternsType } from './patterns.js';
import { unitsType } from './units.js';
import { timeType } from './time.js';
import { areaType } from './area.js';
import { romanType } from './roman.js';
import { placeType } from './place.js';
import { factorsType } from './factors.js';
import { wordType } from './word.js';
import { puzzlesType } from './puzzles.js';

export const PROBLEM_TYPES = [
    simpleType, tablesType, addingType, tensType, negativesType, missingType, expressionsType, equationsType,
    remainderType, fractionsType, decimalsType, percentType, roundingType, compareType, patternsType, unitsType, timeType, areaType, romanType, placeType, factorsType, wordType, puzzlesType,
];

// The page shows a topic first, then the types in it, so the list never gets long.
// Every type is in exactly one topic; the first type of a topic is picked with it.
export const TOPICS = [
    { id: 'calculate', name: 'Calculate', hint: '+ - x :', types: ['simple', 'tables', 'adding', 'tens', 'remainder', 'negatives'] },
    { id: 'expressions', name: 'Brackets and equations', hint: 'a + 3 = 8, (3 + 4) x 5', types: ['missing', 'expressions', 'equations'] },
    { id: 'numbers', name: 'Numbers', hint: 'place value, compare, round', types: ['place', 'compare', 'rounding', 'patterns', 'roman', 'factors'] },
    { id: 'fractions', name: 'Fractions, decimals and percent', hint: '1/2, 2.5, 25%', types: ['fractions', 'decimals', 'percent'] },
    { id: 'measures', name: 'Measures', hint: 'length, time, area', types: ['units', 'time', 'area'] },
    { id: 'thinking', name: 'Thinking', hint: 'word problems, brain teasers', types: ['word', 'puzzles'] },
];

export function topicOf(typeId) {
    return TOPICS.find((topic) => topic.types.includes(typeId));
}

export function findType(id) {
    return PROBLEM_TYPES.find((type) => type.id === id);
}
