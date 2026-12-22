// The words of the page in every language. The code is written in English, and
// translate() swaps the English for the words in <code>.js.

import zh from './zh.js';
import es from './es.js';
import hi from './hi.js';
import ro from './ro.js';
import de from './de.js';

export const TEXTS = { zh, es, hi, ro, de };

// Finds any of the English texts, the longest first; # stands for a number.
function makeFinder(texts) {
    const patterns = Object.keys(texts)
        .sort((x, y) => y.length - x.length)
        .map((text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replaceAll('#', '\\d+'));
    return new RegExp('(?<![A-Za-z\\d])(?:' + patterns.join('|') + ')(?![A-Za-z\\d])', 'g');
}

const FINDERS = Object.fromEntries(Object.entries(TEXTS).map(([code, texts]) => [code, makeFinder(texts)]));

// "4 or more" with "# oder mehr" gives "4 oder mehr". Text that is not listed (sums,
// units, names) stays as it is.
export function translate(text, code) {
    if (!TEXTS[code]) {
        return text;
    }
    return text.replace(FINDERS[code], (found) => {
        const numbers = found.match(/\d+/g) || [];
        let next = 0;
        return TEXTS[code][found.replace(/\d+/g, '#')]
            .replace(/#|\{(\d)\}/g, (mark, place) => numbers[place ? place - 1 : next++]);
    });
}
