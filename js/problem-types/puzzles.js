// Brain teasers, picked at random from js/puzzles/: one file per puzzle, holding its
// answer and its words in every language. The easy ones are trick questions written
// for this page; the others are classic puzzles by H. E. Dudeney, retold.
// js/puzzles/index.js says which puzzles each level has.

import { shuffle } from '../random.js';
import { PUZZLES } from '../puzzles/index.js';
import { LANGUAGES } from './word.js';

const TITLES = {
    en: 'Brain teasers',
    zh: '智力题',
    es: 'Acertijos',
    hi: 'दिमागी पहेलियाँ',
    ro: 'Probleme de istețime',
    de: 'Knobelaufgaben',
};

export async function loadPuzzle(id) {
    const module = await import('../puzzles/problems/' + id + '.js');
    return module.default;
}

export const puzzlesType = {
    id: 'puzzles',
    name: 'Brain teasers',
    onePerPage: true,
    defaultCount: 1,
    fields: [
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: 'trick questions: read them carefully' },
                { value: 'medium', label: 'Medium', hint: 'classic puzzles' },
                { value: 'hard', label: 'Hard', hint: 'classic puzzles that take longer' },
            ],
        },
    ],

    validate(settings) {
        if (!LANGUAGES[settings.language]) {
            return 'Unknown language.';
        }
        if (!PUZZLES[settings.difficulty]) {
            return 'Unknown difficulty.';
        }
        const available = PUZZLES[settings.difficulty].length;
        if (settings.count > available) {
            return 'There are ' + available + ' ' + LANGUAGES.en.levels[settings.difficulty] + ' brain teasers. Pick ' + available + ' or fewer.';
        }
        return '';
    },

    title(settings) {
        return TITLES[settings.language] + ' (' + LANGUAGES[settings.language].levels[settings.difficulty] + ')';
    },

    // Loads `count` different puzzles, picked at random.
    async loadSheet(settings, count) {
        const picked = shuffle(PUZZLES[settings.difficulty]).slice(0, count);
        return { waiting: await Promise.all(picked.map(loadPuzzle)) };
    },

    makeProblem(settings, sheet) {
        const puzzle = sheet.waiting.pop();
        if (!puzzle) {
            return null;
        }
        const language = LANGUAGES[settings.language];
        const words = puzzle[settings.language];
        return {
            text: words.text,
            answerLabel: language.labels.answer + language.colon,
            answer: puzzle.answer,
            answerUnit: words.unit,
            // The solution, a sentence a line.
            steps: words.steps,
            difficulty: words.text.length,
        };
    },
};
