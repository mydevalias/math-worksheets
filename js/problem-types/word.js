// Word problems, picked at random from js/word-problems/: one file per problem, holding
// its sums (shared by all languages) and its words in every language.
// js/word-problems/index.js says which problems each level has.

import { shuffle } from '../random.js';
import { WORD_PROBLEMS } from '../word-problems/index.js';

// `labels` are the words printed around the problem on the sheet.
export const LANGUAGES = {
    en: {
        name: 'English', hint: 'English', title: 'Word problems', colon: ':',
        levels: { easy: 'easy', medium: 'medium', hard: 'hard', extra: 'extra hard' },
        labels: { date: 'Date', name: 'Name', test: 'Test', answer: 'Answer', answers: 'Answers', working: 'Answers with working', page: 'page' },
    },
    zh: {
        name: '中文', hint: 'Chinese', title: '应用题', colon: '：',
        levels: { easy: '简单', medium: '中等', hard: '较难', extra: '很难' },
        labels: { date: '日期', name: '姓名', test: '试卷', answer: '答', answers: '答案', working: '答案和解题过程', page: '页' },
    },
    es: {
        name: 'Español', hint: 'Spanish', title: 'Problemas', colon: ':',
        levels: { easy: 'fácil', medium: 'medio', hard: 'difícil', extra: 'muy difícil' },
        labels: { date: 'Fecha', name: 'Nombre', test: 'Hoja', answer: 'Respuesta', answers: 'Respuestas', working: 'Respuestas con solución', page: 'página' },
    },
    hi: {
        name: 'हिन्दी', hint: 'Hindi', title: 'इबारती सवाल', colon: ':',
        levels: { easy: 'आसान', medium: 'मध्यम', hard: 'कठिन', extra: 'बहुत कठिन' },
        labels: { date: 'तारीख', name: 'नाम', test: 'टेस्ट', answer: 'उत्तर', answers: 'उत्तर', working: 'हल के साथ उत्तर', page: 'पेज' },
    },
    ro: {
        name: 'Română', hint: 'Romanian', title: 'Probleme cu text', colon: ':',
        levels: { easy: 'ușor', medium: 'mediu', hard: 'greu', extra: 'foarte greu' },
        labels: { date: 'Data', name: 'Nume', test: 'Fișa', answer: 'Răspuns', answers: 'Răspunsuri', working: 'Răspunsuri cu rezolvare', page: 'pagina' },
    },
};

export async function loadWordProblem(id) {
    const module = await import('../word-problems/problems/' + id + '.js');
    return module.default;
}

export const wordType = {
    id: 'word',
    name: 'Word problems',
    onePerPage: true,
    defaultCount: 1,
    fields: [
        {
            name: 'language', label: 'Language', kind: 'choice', default: 'en',
            options: Object.entries(LANGUAGES).map(([code, { name, hint }]) => ({ value: code, label: name, hint })),
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: '2 or 3 steps' },
                { value: 'medium', label: 'Medium', hint: '3 to 5 steps' },
                { value: 'hard', label: 'Hard', hint: '4 to 9 steps, fractions and percent' },
                { value: 'extra', label: 'Extra hard', hint: 'ages 12 to 14: ratios, speed, percent changes, area' },
            ],
        },
    ],

    validate(settings) {
        if (!LANGUAGES[settings.language]) {
            return 'Unknown language.';
        }
        if (!WORD_PROBLEMS[settings.difficulty]) {
            return 'Unknown difficulty.';
        }
        const available = WORD_PROBLEMS[settings.difficulty].length;
        if (settings.count > available) {
            return 'There are ' + available + ' ' + LANGUAGES.en.levels[settings.difficulty] + ' word problems. Pick ' + available + ' or fewer.';
        }
        return '';
    },

    title(settings) {
        const words = LANGUAGES[settings.language];
        return words.title + ' (' + words.levels[settings.difficulty] + ')';
    },

    labels(settings) {
        return LANGUAGES[settings.language].labels;
    },

    // Loads `count` different problems, picked at random.
    async loadSheet(settings, count) {
        const picked = shuffle(WORD_PROBLEMS[settings.difficulty]).slice(0, count);
        return { waiting: await Promise.all(picked.map(loadWordProblem)) };
    },

    makeProblem(settings, sheet) {
        const problem = sheet.waiting.pop();
        if (!problem) {
            return null;
        }
        const language = LANGUAGES[settings.language];
        const words = problem[settings.language];
        const lastSum = problem.sums[problem.sums.length - 1];
        return {
            text: words.text,
            answerLabel: language.labels.answer + language.colon,
            answer: Number(lastSum.split(' = ')[1]),
            answerUnit: words.unit,
            // First what is worked out, then the sum.
            steps: problem.sums.flatMap((sum, i) => [words.steps[i] + language.colon, '    ' + sum]),
            difficulty: problem.sums.length,
        };
    },
};
