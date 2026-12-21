// The language picked for the help page and the word problems, remembered in this browser.

const LANGUAGE_KEY = 'math-worksheets-language';

// The language picked last time, else the browser's, else English.
export function firstLanguage(codes) {
    let saved = null;
    try {
        saved = localStorage.getItem(LANGUAGE_KEY);
    } catch (e) {
        console.warn('Could not read the saved language:', e);
    }
    const wanted = [saved, ...navigator.languages.map((code) => code.split('-')[0])];
    return wanted.find((code) => codes.includes(code)) || 'en';
}

export function rememberLanguage(code) {
    try {
        localStorage.setItem(LANGUAGE_KEY, code);
    } catch (e) {
        console.warn('Could not save the language:', e);
    }
}
