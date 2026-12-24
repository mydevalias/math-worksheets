// Page wiring: builds the settings form, shows tests, checks answers.

import { hasHelp } from '../help/topics.js';
import { TOPICS, findType, topicOf } from './problem-types/index.js';
import { generateTest, buildText, buildStepsText, question, isCorrect, translateProblem, textWidth, shownAnswer } from './worksheet.js';
import { firstLanguage, showFlags } from './language.js';
import { translate } from './texts/index.js';
import { loadAllTests, saveTest, saveNewTest, findTest, deleteTest } from './storage.js';

const DEFAULT_COUNT = 30;
let currentTest = null;
let language = 'en';

// An English text in the language of the page.
function say(text) {
    return translate(text, language);
}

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
        main.textContent = say(option.label);
        const hint = document.createElement('span');
        hint.className = 'chip-hint';
        hint.textContent = say(option.hint);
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

// ---------- Topic and problem type ----------

// The type whose settings are on the page.
let shownType = null;

function pickedType() {
    return findType(byId('field-pickType').querySelector('input:checked').value);
}

// The topic buttons, and under them the buttons for the types in the topic, with `typeId` on.
function showTypePicker(typeId) {
    const topic = topicOf(typeId);
    const topics = makeChips({
        name: 'pickTopic', default: topic.id,
        options: TOPICS.map((t) => ({ value: t.id, label: t.name, hint: t.hint })),
    }, false);
    const types = makeChips({
        name: 'pickType', default: typeId,
        options: topic.types.map((id) => ({ value: id, label: findType(id).name, hint: '' })),
    }, false);
    topics.classList.add('word-chips');
    types.classList.add('word-chips');
    byId('topicChips').replaceChildren(topics);
    byId('typeChips').replaceChildren(types);
}

// Keeps the number that was typed, except when going to or from word problems.
function typePicked() {
    const type = pickedType();
    if (type.defaultCount || shownType.defaultCount) {
        byId('count').value = type.defaultCount || DEFAULT_COUNT;
    }
    showTypeFields();
}

// `values`: what to start with instead of the defaults.
function showTypeFields(values = {}) {
    const type = pickedType();
    shownType = type;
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
        title.textContent = say(field.label);
        const control = makeFieldControl({ ...field, default: values[field.name] ?? field.default });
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
    const type = pickedType();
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
    const type = pickedType();
    const settings = { type: type.id, count: Number(byId('count').value), language };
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
        item.textContent = say(message);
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
        const made = type.makeProblem(settings, sheet);
        if (made === null) {
            showError('No problems fit these settings.');
            return;
        }
        const problem = translateProblem(made, language);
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

// Fills the print area with the text pages: a form feed in the text starts a new page.
function setPrintSheet(text) {
    const sheet = byId('printSheet');
    sheet.innerHTML = '';
    for (const page of text.split('\f')) {
        const pre = document.createElement('pre');
        pre.className = 'print-page';
        pre.textContent = page.replace(/^\n+/, '');
        sheet.appendChild(pre);
    }
}

// Prints the answers, then puts the test back, so that Ctrl+P prints the test.
function printText(text) {
    setPrintSheet(text);
    window.print();
    setPrintSheet(buildText(currentTest, false));
}

function showTestHeader(test) {
    byId('testMeta').textContent = say('Test') + ' ' + test.number + '  ·  ' + test.date + '  ·  ID: ' + test.id;
    byId('score').textContent = test.score === null ? '' : test.score;
}

// "345 cm", or just "345"
function typeOfTest(test) {
    return findType(test.settings.type);
}

function answerText(problem) {
    return shownAnswer(problem) + (problem.answerUnit ? ' ' + problem.answerUnit : '');
}

function showTest(test) {
    currentTest = test;
    setPrintSheet(buildText(test, false));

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
        longestText = Math.max(longestText, textWidth(question(p)));
        longestAnswer = Math.max(longestAnswer, answerText(p).length);
        const item = document.createElement('li');
        const label = document.createElement('span');
        label.textContent = String(i + 1).padStart(2) + ') ' + (p.answerLabel ? p.text : question(p));
        const input = document.createElement('input');
        // A phone's number keyboard may have no minus, so types with negative answers get the
        // text keyboard on every problem: one only where the answer is negative would give it away.
        input.inputMode = typeof p.answer === 'number' && !typeOfTest(test).signedAnswers ? 'numeric' : 'text';
        // Long written answers, such as a problem with its brackets, get a box to match.
        if (String(p.answer).length > 8) {
            input.style.width = (String(p.answer).length + 3) + 'ch';
        }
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
                correction.textContent = shownAnswer(test.problems[i]);
                item.appendChild(correction);
            }
        }
    }

    test.score = say('Correct') + ': ' + correct + '/' + items.length + '   ' + say('Wrong') + ': ' + wrong + '   ' + say('Blank') + ': ' + blank;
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
            answer.textContent = shownAnswer(test.problems[i]);
            items[i].appendChild(answer);
        }
    }
}

// ---------- Saved tests ----------

// The list shows the newest tests first, a few at a time.
const SAVED_PAGE_SIZE = 10;
let savedShown = SAVED_PAGE_SIZE;

function showSavedList() {
    const list = byId('savedList');
    list.innerHTML = '';
    const tests = Object.values(loadAllTests());
    tests.sort((x, y) => (x.date < y.date ? 1 : -1));

    if (tests.length === 0) {
        const note = document.createElement('small');
        note.textContent = say('No saved tests yet.');
        const item = document.createElement('li');
        item.appendChild(note);
        list.appendChild(item);
        return;
    }
    for (const test of tests.slice(0, savedShown)) {
        const item = document.createElement('li');
        item.textContent = say('Test') + ' ' + test.number + ' — ' + test.date + ' — ' + test.title + (test.score ? ' — ' + test.score : '') + ' ';
        const id = document.createElement('small');
        id.textContent = test.id;
        const openButton = document.createElement('button');
        openButton.textContent = say('Open');
        openButton.onclick = () => showTest(test);
        const deleteButton = document.createElement('button');
        deleteButton.textContent = say('Delete');
        deleteButton.onclick = () => {
            if (confirm(say('Delete this test?'))) {
                deleteTest(test.id);
                showSavedList();
            }
        };
        item.appendChild(id);
        item.appendChild(openButton);
        item.appendChild(deleteButton);
        list.appendChild(item);
    }
    if (tests.length > savedShown) {
        const moreButton = document.createElement('button');
        moreButton.className = 'more';
        moreButton.textContent = say('Show more') + ' (' + (tests.length - savedShown) + ')';
        moreButton.onclick = () => {
            savedShown += SAVED_PAGE_SIZE;
            showSavedList();
        };
        const item = document.createElement('li');
        item.className = 'more-item';
        item.appendChild(moreButton);
        list.appendChild(item);
    }
}

// ---------- Language ----------

// The texts in index.html are English; each is kept to translate it again later.
function showPageTexts() {
    document.documentElement.lang = language;
    for (const element of document.querySelectorAll('[data-translate]')) {
        element.dataset.english ??= element.textContent;
        element.textContent = say(element.dataset.english);
    }
    document.title = say('Math worksheet generator');
    byId('findId').placeholder = say('Test number (e.g. 12) or ID');
}

// The settings that were picked stay. An open test keeps the language it was made in,
// like the sheet that was printed.
function changeLanguage(code) {
    const picked = readSettings();
    language = code;
    showFlags(byId('languages'), language, changeLanguage);
    showPageTexts();
    showTypePicker(picked.type);
    showTypeFields(picked);
    byId('error').textContent = '';
    if (currentTest) {
        showTestHeader(currentTest);
    }
    showSavedList();
}

// ---------- Start ----------

function init() {
    language = firstLanguage();
    showFlags(byId('languages'), language, changeLanguage);
    showPageTexts();
    showTypePicker(TOPICS[0].types[0]);
    // A topic button picks the first type in it; a type button just that type.
    byId('topicChips').addEventListener('change', (event) => {
        showTypePicker(TOPICS.find((topic) => topic.id === event.target.value).types[0]);
        typePicked();
    });
    byId('typeChips').addEventListener('change', typePicked);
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
                byId('error').textContent = say(LOAD_ERROR);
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
        downloadText('test-' + currentTest.number + '-answers.txt', buildText(currentTest, true));
    };
    byId('downloadSteps').onclick = () => {
        downloadText('test-' + currentTest.number + '-working.txt', buildStepsText(currentTest));
    };
    byId('printQuestions').onclick = () => printText(buildText(currentTest, false));
    byId('printAnswers').onclick = () => printText(buildText(currentTest, true));
    byId('check').onclick = checkAnswers;
    byId('showAnswers').onclick = showAnswers;

    byId('findButton').onclick = () => {
        const test = findTest(byId('findId').value);
        byId('error').textContent = test ? '' : say('No saved test with that number or ID in this browser.');
        if (test) {
            showTest(test);
        }
    };

    showSavedList();
}

init();
