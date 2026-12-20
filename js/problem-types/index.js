// Every problem type the page offers. To add one, write a file like simple.js
// (id, name, fields, validate, title, makeProblem) and list it here.

import { simpleType } from './simple.js';
import { expressionsType } from './expressions.js';
import { equationsType } from './equations.js';

export const PROBLEM_TYPES = [simpleType, expressionsType, equationsType];

export function findType(id) {
    return PROBLEM_TYPES.find((type) => type.id === id);
}
