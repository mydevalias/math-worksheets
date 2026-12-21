// Page wiring: builds the settings form, shows tests, checks answers.

import { hasHelp } from '../help/topics.js';
import { PROBLEM_TYPES, findType } from './problem-types/index.js';
import { generateTest, buildText, buildStepsText, question, isCorrect } from './worksheet.js';
import { firstLanguage, rememberLanguage } from './language.js';
import { loadAllTests, saveTest, saveNewTest, findTest, deleteTest } from './storage.js';

const DEFAULT_COUNT = 30;
let currentTest = null;

function byId(id) {
    return document.getElementById(id);
}

// Only the harder types have an explanation in help/.
function showHelpLink(id, typeId) {
    byId(id).hidden = !hasHelp(typeId);
    byId(id).href = 'help/#' + typeId;
}

// ---------- Settings form ----------

// A row of clickable buttons. `multiple` lets several be on at once (checkboxes),
// otherwise exactly one is on (radio buttons).
function makeChips(field, multiple) {
    const group = document.createElement('div');
    group.id = 'field-' + field.name;
    group.className = 'chips';
    for (const option of field.options) {
        const chip = document.createElement('label');
        chip.className = 'chip';
        const input = document.createElement('input');
        input.type = multiple ? 'checkbox' : 'radio';
        input.name = 'field-' + field.name;
        input.value = option.value;
        input.checked = multiple ? field.default.includes(option.value) : option.value === field.default;
        const main = document.createElement('span');
        main.className = 'chip-main';
        main.textContent = option.label;
        const hint = document.createElement('span');
        hint.className = 'chip-hint';
        hint.textContent = option.hint;
        chip.append(input, main, hint);
        group.appendChild(chip);
    }
    return group;
}

function makeFieldControl(field) {
    if (field.kind === 'choice') {
        return makeChips(field, false);
    }
    if (field.kind === 'multi') {
        return makeChips(field, true);
    }
    if (field.kind === 'number') {
        const input = document.createElement('input');
        input.id = 'field-' + field.name;
        input.type = 'number';
        input.min = field.min;
        input.max = field.max;
        input.value = field.default;
        return input;
    }
    throw new Error('Unknown field kind: ' + field.kind);
}

function showTypeFields() {
    const type = findType(byId('type').value);
    showHelpLink('typeHelp', type.id);
    const container = byId('typeFields');
    container.innerHTML = '';
    for (const field of type.fields) {
        const wrapper = document.createElement('div');
        wrapper.id = 'wrapper-' + field.name;
        // Number boxes sit side by side; button rows get a line of their own.
        wrapper.className = field.kind === 'number' ? 'field' : 'field full-row';
        const title = document.createElement('span');
        title.className = 'field-label';
        title.textContent = field.label;
        const isLanguage = field.name === 'language';
        const control = makeFieldControl(isLanguage ? { ...field, default: firstLanguage(field.options.map((o) => o.value)) } : field);
        if (isLanguage) {
            control.addEventListener('change', () => rememberLanguage(readFieldValue(field)));
        }
        wrapper.append(title, control);
        container.appendChild(wrapper);
    }
    settingsChanged();
}

// A field with `showWhen` only shows when another field has one of the listed values,
// e.g. carrying only for + and -.
function isShown(field) {
    if (!field.showWhen) {
        return true;
    }
    const picked = readFieldValue({ name: field.showWhen.field, kind: 'multi' });
    return field.showWhen.values.some((value) => picked.includes(value));
}

function settingsChanged() {
    const type = findType(byId('type').value);
    for (const field of type.fields) {
        byId('wrapper-' + field.name).hidden = !isShown(field);
    }
    showExamples();
}

function readFieldValue(field) {
    const control = byId('field-' + field.name);
    if (field.kind === 'number') {
        return Number(control.value);
    }
    const checked = Array.from(control.querySelectorAll('input:checked'), (input) => input.value);
    if (field.kind === 'multi') {
        return checked;
    }
    return checked[0];
}

function readSettings() {
    const type = findType(byId('type').value);
    const settings = { type: type.id, count: Number(byId('count').value) };
    for (const field of type.fields) {
        if (isShown(field)) {
            settings[field.name] = readFieldValue(field);
        }
    }
    return settings;
}

const LOAD_ERROR = 'Could not load the problems. Check the internet connection and try again.';
let examplesRun = 0;

// A few sample problems with answers, so the settings are easy to judge before generating.
async function showExamples() {
    const settings = readSettings();
    const type = findType(settings.type);
    const list = byId('examples');
    const showError = (message) => {
        const item = document.createElement('li');
        item.className = 'example-error';
        item.textContent = message;
        list.replaceChildren(item);
    };

    const thisRun = ++examplesRun;
    const settingsError = type.validate(settings);
    if (settingsError) {
        showError(settingsError);
        return;
    }
    const howMany = type.onePerPage ? 1 : 3;
    let sheet = {};
    if (type.loadSheet) {
        try {
            sheet = await type.loadSheet(settings, howMany);
        } catch (e) {
            console.error(e);
            showError(LOAD_ERROR);
            return;
        }
        // The settings changed while this was loading: newer examples are on their way.
        if (thisRun !== examplesRun) {
            return;
        }
    }
    list.innerHTML = '';
    for (let i = 0; i < howMany; i++) {
        const problem = type.makeProblem(settings, sheet);
        if (problem === null) {
            showError('No problems fit these settings.');
            return;
        }
        const item = document.createElement('li');
        item.textContent = question(problem) + ' ' + answerText(problem);
        list.appendChild(item);
    }
}

// ---------- Test ----------

function downloadText(filename, text) {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);
}

// Tests saved before the counters existed have no such fields.
function answersSeenText(test) {
    const checked = test.timesChecked || 0;
    const shown = test.timesAnswersShown || 0;
    const downloaded = test.timesAnswersDownloaded || 0;
    return 'Answers seen: checked ' + checked + 'x, shown ' + shown + 'x, downloaded ' + downloaded + 'x';
}

function showTestHeader(test) {
    byId('testMeta').textContent = 'Test ' + test.number + '  ·  ' + test.date + '  ·  ID: ' + test.id;
    byId('answersSeen').textContent = answersSeenText(test);
    byId('score').textContent = test.score === null ? '' : test.score;
}

// "345 cm", or just "345"
function answerText(problem) {
    return problem.answer + (problem.answerUnit ? ' ' + problem.answerUnit : '');
}

function showTest(test) {
    currentTest = test;

    byId('test').hidden = false;
    byId('testTitle').textContent = test.title;
    showHelpLink('testHelp', test.settings.type);
    byId('answerHint').textContent = test.answerHint || '';
    showTestHeader(test);

    const list = byId('problems');
    list.innerHTML = '';
    let longestText = 0;
    let longestAnswer = 0;
    for (let i = 0; i < test.problems.length; i++) {
        const p = test.problems[i];
        longestText = Math.max(longestText, question(p).length);
        longestAnswer = Math.max(longestAnswer, answerText(p).length);
        const item = document.createElement('li');
        const label = document.createElement('span');
        label.textContent = String(i + 1).padStart(2) + ') ' + (p.answerLabel ? p.text : question(p));
        const input = document.createElement('input');
        input.inputMode = typeof p.answer === 'number' ? 'numeric' : 'text';
        input.value = test.typed[i] || '';
        item.appendChild(label);
        if (p.answerLabel) {
            // A question in words takes the whole width; the answer goes under it.
            label.className = 'words';
            const answerLabel = document.createElement('span');
            answerLabel.textContent = p.answerLabel;
            item.appendChild(answerLabel);
        }
        item.appendChild(input);
        if (p.answerUnit) {
            const unit = document.createElement('span');
            unit.textContent = p.answerUnit;
            item.appendChild(unit);
        }
        list.appendChild(item);
    }
    // Columns wide enough for "12) ", the problem, and its unit and correction after the box.
    list.style.setProperty('--problem-chars', 4 + longestText + longestAnswer);
    const type = findType(test.settings.type);
    list.classList.toggle('one-column', type.oneColumn === true || type.onePerPage === true);
    list.lang = test.settings.language || 'en';
}

function checkAnswers() {
    const test = currentTest;
    const items = document.querySelectorAll('#problems li');
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const input = item.querySelector('input');
        const old = item.querySelector('.correction');
        if (old) {
            old.remove();
        }
        item.classList.remove('right', 'wrong');

        const typed = input.value.trim();
        test.typed[i] = typed;
        if (typed === '') {
            blank++;
        } else if (isCorrect(test.problems[i], typed)) {
            correct++;
            item.classList.add('right');
        } else {
            wrong++;
            item.classList.add('wrong');
            // When the answers are already shown, the red mark is enough.
            if (!item.querySelector('.shown-answer')) {
                const correction = document.createElement('span');
                correction.className = 'correction';
                correction.textContent = test.problems[i].answer;
                item.appendChild(correction);
            }
        }
    }

    test.score = 'Correct: ' + correct + '/' + items.length + '   Wrong: ' + wrong + '   Blank: ' + blank;
    test.timesChecked = (test.timesChecked || 0) + 1;
    showTestHeader(test);
    saveTest(test);
    showSavedList();
}

// Each answer next to its box, without marking anything right or wrong.
function showAnswers() {
    const test = currentTest;
    const items = document.querySelectorAll('#problems li');
    for (let i = 0; i < items.length; i++) {
        const correction = items[i].querySelector('.correction');
        if (correction) {
            correction.remove();
        }
        if (!items[i].querySelector('.shown-answer')) {
            const answer = document.createElement('span');
            answer.className = 'shown-answer';
            answer.textContent = test.problems[i].answer;
            items[i].appendChild(answer);
        }
    }
    test.timesAnswersShown = (test.timesAnswersShown || 0) + 1;
    showTestHeader(test);
    saveTest(test);
    showSavedList();
}

// ---------- Saved tests ----------

function showSavedList() {
    const list = byId('savedList');
    list.innerHTML = '';
    const tests = Object.values(loadAllTests());
    tests.sort((x, y) => (x.date < y.date ? 1 : -1));

    if (tests.length === 0) {
        list.innerHTML = '<li><small>No saved tests yet.</small></li>';
        return;
    }
    for (const test of tests) {
        const item = document.createElement('li');
        item.textContent = 'Test ' + test.number + ' — ' + test.date + ' — ' + test.title + (test.score ? ' — ' + test.score : '') +
            ' — ' + answersSeenText(test) + ' ';
        const id = document.createElement('small');
        id.textContent = test.id;
        const openButton = document.createElement('button');
        openButton.textContent = 'Open';
        openButton.onclick = () => showTest(test);
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => {
            if (confirm('Delete this test?')) {
                deleteTest(test.id);
                showSavedList();
            }
        };
        item.appendChild(id);
        item.appendChild(openButton);
        item.appendChild(deleteButton);
        list.appendChild(item);
    }
}

// ---------- Start ----------

function init() {
    const typeSelect = byId('type');
    for (const type of PROBLEM_TYPES) {
        const option = document.createElement('option');
        option.value = type.id;
        option.textContent = type.name;
        typeSelect.appendChild(option);
    }
    let previousType = findType(typeSelect.value);
    typeSelect.onchange = () => {
        const type = findType(typeSelect.value);
        // Keep the number that was typed, except when going to or from word problems.
        if (type.defaultCount || previousType.defaultCount) {
            byId('count').value = type.defaultCount || DEFAULT_COUNT;
        }
        previousType = type;
        showTypeFields();
    };
    byId('typeFields').addEventListener('input', settingsChanged);
    byId('moreExamples').onclick = showExamples;
    showTypeFields();

    byId('generate').onclick = async () => {
        const settings = readSettings();
        const type = findType(settings.type);
        let sheet = {};
        if (type.loadSheet && !type.validate(settings)) {
            try {
                sheet = await type.loadSheet(settings, settings.count);
            } catch (e) {
                console.error(e);
                byId('error').textContent = LOAD_ERROR;
                return;
            }
        }
        const outcome = generateTest(settings, sheet);
        byId('error').textContent = outcome.error || '';
        if (outcome.test) {
            showTest(saveNewTest(outcome.test));
            showSavedList();
        }
    };

    byId('downloadQuestions').onclick = () => {
        downloadText('test-' + currentTest.number + '.txt', buildText(currentTest, false));
    };
    byId('downloadAnswers').onclick = () => {
        currentTest.timesAnswersDownloaded = (currentTest.timesAnswersDownloaded || 0) + 1;
        saveTest(currentTest);
        showTestHeader(currentTest);
        showSavedList();
        downloadText('test-' + currentTest.number + '-answers.txt', buildText(currentTest, true));
    };
    byId('downloadSteps').onclick = () => {
        currentTest.timesAnswersDownloaded = (currentTest.timesAnswersDownloaded || 0) + 1;
        saveTest(currentTest);
        showTestHeader(currentTest);
        showSavedList();
        downloadText('test-' + currentTest.number + '-working.txt', buildStepsText(currentTest));
    };
    byId('check').onclick = checkAnswers;
    byId('showAnswers').onclick = showAnswers;

    byId('findButton').onclick = () => {
        const test = findTest(byId('findId').value);
        byId('error').textContent = test ? '' : 'No saved test with that number or ID in this browser.';
        if (test) {
            showTest(test);
        }
    };

    showSavedList();
}

init();
