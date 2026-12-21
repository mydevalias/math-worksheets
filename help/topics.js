// The topics of the help page and all their maths, shared by every language.
// The words are in texts/: for each example one sentence per line, in the same order.
//
// id: the problem type it explains (also the link: help/#equations)
// tryIt: settings for the practice problems; working(problem): the solution as lines
// without words, for types whose own working has English words in it.

export const TOPICS = [
    {
        id: 'expressions',
        examples: [
            { problem: '20 - 2 x (3 + 4)', lines: ['3 + 4 = 7', '2 x 7 = 14', '20 - 14 = 6'] },
            { problem: '{[(1 + 2) x 4 - 2] : 5 + 3} x 2', lines: ['1 + 2 = 3', '3 x 4 - 2 = 10', '10 : 5 + 3 = 5', '5 x 2 = 10'] },
            { problem: '3²   2³   √9', lines: ['3² = 3 x 3 = 9', '2³ = 2 x 2 x 2 = 8', '√9 = 3'] },
        ],
        watch: '3 + 4 x 5 = 3 + 20 = 23',
        tryIt: { operations: ['+', '-', 'x', ':'], brackets: '1', difficulty: 'easy' },
    },
    {
        id: 'equations',
        examples: [
            { problem: 'a x 3 + 5 = 26', lines: ['a x 3 = 26 - 5 = 21', 'a = 21 : 3 = 7', '7 x 3 + 5 = 26'] },
        ],
        watch: '20 - a = 8   a = 20 - 8 = 12',
        tryIt: { operations: ['+', '-', 'x', ':'], brackets: '0', difficulty: 'easy' },
    },
    {
        id: 'remainder',
        examples: [
            { problem: '47 : 5', lines: ['9 x 5 = 45', '47 - 45 = 2', '47 : 5 = 9 r 2'] },
        ],
        watch: '47 : 5 = 8 r 7   ✗',
        tryIt: { difficulty: 'easy' },
        // "9 x 5 = 45, and 47 - 45 = 2 (less than 5)"
        working: (problem) => problem.steps[0].replace(/ \(.*\)$/, '').split(', and '),
    },
    {
        id: 'fractions',
        examples: [
            { problem: '3/4 of 20', lines: ['20 : 4 = 5', '5 x 3 = 15'] },
        ],
        watch: '20 : 4 x 3',
        tryIt: { difficulty: 'medium' },
        // "20 : 4 = 5, and 5 x 3 = 15"
        working: (problem) => problem.steps[0].split(', and '),
    },
    {
        id: 'rounding',
        examples: [
            { problem: '47 to the nearest 10', lines: ['40 ... 47 ... 50', '47 → 50'] },
            { problem: '4738 to the nearest 100', lines: ['4700 ... 4738 ... 4800', '4738 → 4700'] },
        ],
        watch: '45 → 50',
        tryIt: { difficulty: 'easy' },
        // The number between its two round neighbours: 40 ... 47 ... 50
        working(problem) {
            const [n, place] = problem.text.match(/\d+/g).map(Number);
            const below = Math.floor(n / place) * place;
            return [below + ' ... ' + n + ' ... ' + (below + place)];
        },
    },
    {
        id: 'roman',
        examples: [
            { problem: 'I = 1   V = 5   X = 10   L = 50   C = 100   D = 500   M = 1000', lines: ['XVI = 10 + 5 + 1 = 16', 'IV = 5 - 1 = 4', '47 = 40 + 7 = XL + VII = XLVII'] },
        ],
        watch: '4 = IV',
        tryIt: { direction: 'both', difficulty: 'easy' },
    },
];

export function hasHelp(typeId) {
    return TOPICS.some((topic) => topic.id === typeId);
}
