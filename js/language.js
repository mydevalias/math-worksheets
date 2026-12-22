// The language of the page and of the help, picked with the flags and remembered in this browser.

const LANGUAGE_KEY = 'math-worksheets-language';

export const LANGUAGE_NAMES = { en: 'English', zh: '中文', es: 'Español', hi: 'हिन्दी', ro: 'Română', de: 'Deutsch' };

// The language picked last time, else the browser's, else English.
export function firstLanguage() {
    let saved = null;
    try {
        saved = localStorage.getItem(LANGUAGE_KEY);
    } catch (e) {
        console.warn('Could not read the saved language:', e);
    }
    const wanted = [saved, ...navigator.languages.map((code) => code.split('-')[0])];
    return wanted.find((code) => Object.hasOwn(LANGUAGE_NAMES, code)) || 'en';
}

function rememberLanguage(code) {
    try {
        localStorage.setItem(LANGUAGE_KEY, code);
    } catch (e) {
        console.warn('Could not save the language:', e);
    }
}

// Fills `container` with a flag for each language; the picked one also shows its name.
export function showFlags(container, current, onPick) {
    const flags = Object.entries(LANGUAGE_NAMES).map(([code, name]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.lang = code;
        button.title = name;
        button.setAttribute('aria-label', name);
        button.setAttribute('aria-pressed', String(code === current));
        const flag = document.createElement('img');
        flag.src = new URL('../flags/' + code + '.svg', import.meta.url);
        flag.alt = '';
        button.append(flag);
        if (code === current) {
            button.append(name);
        }
        button.onclick = () => {
            rememberLanguage(code);
            onPick(code);
            container.querySelector('[aria-pressed=true]').focus();
        };
        return button;
    });
    container.replaceChildren(...flags);
}
