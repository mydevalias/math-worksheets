// The help page: how to solve the harder problem types, in several languages.

import { TOPICS } from './topics.js';
import { TEXTS } from './texts/index.js';
import { findType } from '../js/problem-types/index.js';
import { question, translateProblem } from '../js/worksheet.js';
import { translate } from '../js/texts/index.js';
import { firstLanguage, showFlags } from '../js/language.js';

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

function makeExample(example, sentences) {
    const box = element('div', 'example');
    box.appendChild(element('div', 'math', translate(example.problem, document.documentElement.lang)));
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
        const translated = translateProblem(problem, document.documentElement.lang);
        const working = topic.working ? topic.working(problem) : translated.steps;
        problemLine.textContent = question(translated) + ' ?';
        solution.textContent = [...working, question(translated) + ' ' + problem.answer].join('\n');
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

    showFlags(document.getElementById('languages'), code, show);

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
