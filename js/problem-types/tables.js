// Times tables: only the tables that were picked, e.g. 7 x 8 = 56 and 56 : 7 = 8.
// Every fact of the picked tables comes once before any comes again, and 7 x 8 and
// 8 x 7 count as the same fact. Dots show a product as equal groups: ●●●● ●●●● ●●●● is 3 x 4.

import { shuffle } from '../random.js';

export const TABLES = ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

// x 1 and : 1 teach nothing, so each table goes from x 2 to x 10.
const FACTORS = [2, 3, 4, 5, 6, 7, 8, 9, 10];

// Dots: at most 5 groups of at most 10, so a problem stays short enough to count.
const MOST_GROUPS = 5;
const LARGEST_GROUP = 10;
const DOT = '●';

// One fact: `table` times `factor`, asked as x or :, or as dots (groups of `table`).
function factsOf(settings) {
    const operations = settings.operations.map((op) => (op === 'x' && settings.show === 'dots' ? 'dots' : op));
    const facts = [];
    const seen = new Set();
    for (const table of settings.tables.map(Number)) {
        for (const factor of FACTORS) {
            for (const operation of operations) {
                if (operation === 'dots' && (factor > MOST_GROUPS || table > LARGEST_GROUP)) {
                    continue;
                }
                // 7 x 8 from the 7 table and 8 x 7 from the 8 table are one fact.
                const key = operation + ' ' + Math.min(table, factor) + ' ' + Math.max(table, factor);
                if (operation !== ':' && seen.has(key)) {
                    continue;
                }
                seen.add(key);
                facts.push({ table, factor, operation });
            }
        }
    }
    return facts;
}

// The table counted up to the answer: 7, 14, 21, 28
function countUp(table, factor) {
    const multiples = [];
    for (let i = 1; i <= factor; i++) {
        multiples.push(table * i);
    }
    return multiples.join(', ');
}

function makeFact({ table, factor, operation }) {
    const product = table * factor;
    if (operation === ':') {
        return {
            text: product + ' : ' + table,
            answer: factor,
            steps: ['check: ' + factor + ' x ' + table + ' = ' + product],
        };
    }
    if (operation === 'dots') {
        const group = DOT.repeat(table);
        return {
            text: Array(factor).fill(group).join(' '),
            answer: product,
            steps: [factor + ' groups of ' + table + ': ' + factor + ' x ' + table + ' = ' + product],
        };
    }
    // The table's number is written first or second, as both turn up in the wild.
    const text = Math.random() < 0.5 ? table + ' x ' + factor : factor + ' x ' + table;
    return { text, answer: product, steps: [countUp(table, factor)] };
}

export const tablesType = {
    id: 'tables',
    name: 'Times tables',
    fields: [
        {
            name: 'tables', label: 'Tables (pick one or more)', kind: 'multi',
            default: ['2', '3', '4', '5', '6', '7', '8', '9', '10'],
            options: TABLES.map((table) => ({ value: table, label: table, hint: table + ' x 3 = ' + Number(table) * 3 })),
        },
        {
            name: 'operations', label: 'Operations (pick one or more)', kind: 'multi', default: ['x'],
            options: [
                { value: 'x', label: 'x', hint: '7 x 8' },
                { value: ':', label: ':', hint: '56 : 7' },
            ],
        },
        {
            name: 'show', label: 'Show x as', kind: 'choice', default: 'numbers',
            showWhen: { field: 'operations', values: ['x'] },
            options: [
                { value: 'numbers', label: '3 x 4', hint: 'numbers' },
                { value: 'dots', label: '●●●● ●●●● ●●●●', hint: 'groups of dots, up to 5 groups of 10' },
            ],
        },
    ],

    validate(settings) {
        if (!Array.isArray(settings.tables) || settings.tables.length === 0) {
            return 'Pick at least one table.';
        }
        if (!settings.tables.every((table) => TABLES.includes(table))) {
            return 'Unknown table.';
        }
        if (!Array.isArray(settings.operations) || settings.operations.length === 0) {
            return 'Pick at least one operation.';
        }
        if (!settings.operations.every((op) => op === 'x' || op === ':')) {
            return 'Unknown operation.';
        }
        if (settings.show === 'dots' && settings.operations.includes('x') && factsOf(settings).length === 0) {
            return 'Dots go up to the 10 table. Pick a smaller table, or numbers.';
        }
        return '';
    },

    title(settings) {
        let title = 'Times tables ' + settings.tables.join(' ') + ' (' + settings.operations.join(' ') + ')';
        if (settings.show === 'dots' && settings.operations.includes('x')) {
            title += ' - dots';
        }
        return title;
    },

    // Deals the facts like cards: all of them once, shuffled, before dealing again.
    // Each operation has its own pile and they take turns, so x and : come equally often
    // (there are fewer dot pictures than divisions).
    makeProblem(settings, sheet) {
        if (!sheet.tablePiles) {
            sheet.tablePiles = {};
            sheet.tableTurn = 0;
        }
        const kinds = [...new Set(factsOf(settings).map((fact) => fact.operation))];
        const kind = kinds[sheet.tableTurn % kinds.length];
        sheet.tableTurn++;
        if (!sheet.tablePiles[kind] || sheet.tablePiles[kind].length === 0) {
            sheet.tablePiles[kind] = shuffle(factsOf(settings).filter((fact) => fact.operation === kind));
        }
        return makeFact(sheet.tablePiles[kind].pop());
    },
};

// For tests: how many different facts the settings have.
export function factCount(settings) {
    return factsOf(settings).length;
}
