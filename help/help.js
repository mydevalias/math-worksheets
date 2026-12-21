// The help page: how to solve the harder problem types, in several languages.

import { TOPICS } from './topics.js';
import { TEXTS } from './texts/index.js';
import { findType } from '../js/problem-types/index.js';
import { question } from '../js/worksheet.js';

const LANGUAGE_KEY = 'math-worksheets-language';

function element(tag, className, text) {
    const el = document.createElement(tag);
    if (className) {
        el.className = className;
    }
    if (text) {
        el.textContent = text;
    }
    return el;
}

// The language picked last time, else the browser's, else English.
function firstLanguage() {
    let saved = null;
    try {
        saved = localStorage.getItem(LANGUAGE_KEY);
    } catch (e) {
        console.warn('Could not read the saved language:', e);
    }
    const wanted = [saved, ...navigator.languages.map((code) => code.split('-')[0])];
    return wanted.find((code) => Object.hasOwn(TEXTS, code)) || 'en';
}

function rememberLanguage(code) {
    try {
        localStorage.setItem(LANGUAGE_KEY, code);
    } catch (e) {
        console.warn('Could not save the language:', e);
    }
}

function makeExample(example, sentences) {
    const box = element('div', 'example');
    box.appendChild(element('div', 'math', example.problem));
    const list = element('ol');
    example.lines.forEach((line, i) => {
        const item = element('li');
        item.append(element('div', '', sentences[i]), element('div', 'math', line));
        list.appendChild(item);
    });
    box.appendChild(list);
    return box;
}

// A new problem each time, with its solution behind a button.
function makeTryIt(topic, text) {
    const box = element('div', 'example try');
    const problemLine = element('div', 'math');
    const solution = element('div', 'math solution');
    const showButton = element('button', '', text.showSolution);
    const anotherButton = element('button', '', text.another);

    function newProblem() {
        const problem = findType(topic.id).makeProblem(topic.tryIt, {});
        const working = topic.working ? topic.working(problem) : problem.steps;
        problemLine.textContent = question(problem) + ' ?';
        solution.textContent = [...working, question(problem) + ' ' + problem.answer].join('\n');
        solution.hidden = true;
    }
    showButton.onclick = () => {
        solution.hidden = false;
    };
    anotherButton.onclick = newProblem;
    newProblem();

    const buttons = element('div', 'buttons');
    buttons.append(showButton, anotherButton);
    box.append(element('strong', '', text.tryIt), problemLine, solution, buttons);
    return box;
}

function makeTopic(topic, text) {
    const words = text.topics[topic.id];
    const section = element('section');
    section.id = topic.id;
    section.append(element('h2', '', words.title), element('p', '', words.idea));
    topic.examples.forEach((example, i) => section.appendChild(makeExample(example, words.examples[i])));
    const watch = element('div', 'watch');
    watch.append(element('strong', '', text.watchOut), element('div', '', words.watch), element('div', 'math', topic.watch));
    section.append(watch, makeTryIt(topic, text));
    return section;
}

function show(code) {
    const text = TEXTS[code];
    document.documentElement.lang = code;
    document.title = text.pageTitle;
    document.getElementById('pageTitle').textContent = text.pageTitle;
    document.getElementById('back').textContent = '← ' + text.back;
    document.getElementById('signs').textContent = text.signs;

    const languages = Object.entries(TEXTS).map(([other, { language }]) => {
        const button = element('button', '', language);
        button.lang = other;
        button.setAttribute('aria-pressed', String(other === code));
        button.onclick = () => {
            rememberLanguage(other);
            show(other);
        };
        return button;
    });
    document.getElementById('languages').replaceChildren(...languages);

    const links = TOPICS.map((topic) => {
        const link = element('a', '', text.topics[topic.id].title);
        link.href = '#' + topic.id;
        return link;
    });
    document.getElementById('contents').replaceChildren(...links);
    document.getElementById('topics').replaceChildren(...TOPICS.map((topic) => makeTopic(topic, text)));
}

show(firstLanguage());
// The sections did not exist yet when the browser looked for the linked one.
const linked = document.getElementById(location.hash.slice(1));
if (linked) {
    linked.scrollIntoView();
}
