// Number facts: GCD (24, 36) = 12, LCM (6, 8) = 24, 60 = 2 x 2 x 3 x 5, average of (12, 15, 18) = 15.
// Rules that keep them worth doing:
// - GCD and LCM: neither number divides the other (LCM (4, 8) is just 8), and the GCD is
//   at least 2; beyond easy the LCM is never simply the product, so it takes thought.
// - Prime factors: at least two different primes (not just 2 x 2 x 2), smallest first.
// - Average: different numbers, and the average is a whole number.
// The picked kinds take turns.

import { randomInt, pickOne } from '../random.js';

const KINDS = ['gcd', 'lcm', 'primes', 'average'];

// largest: the largest number in GCD and LCM; divisor: the range of the GCD, and of the
// common factor in LCM (1 there means numbers with nothing in common, as 4 and 5);
// lcm: the largest LCM; primes: the primes to use and how many, with the largest product;
// average: how many numbers, and the largest.
const LEVELS = {
    easy: { largest: 30, divisor: [2, 10], lcmDivisor: [1, 5], lcm: 60, primes: [2, 3, 5, 7], primeCount: [2, 3], product: 100, average: [2, 3], averageLargest: 30 },
    medium: { largest: 100, divisor: [3, 25], lcmDivisor: [2, 10], lcm: 200, primes: [2, 3, 5, 7], primeCount: [3, 4], product: 500, average: [3, 4], averageLargest: 100 },
    hard: { largest: 300, divisor: [4, 60], lcmDivisor: [2, 30], lcm: 1000, primes: [2, 3, 5, 7, 11, 13], primeCount: [4, 5], product: 5000, average: [4, 5], averageLargest: 300 },
};

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

// 60 -> [2, 2, 3, 5]
export function primeFactors(n) {
    const factors = [];
    let rest = n;
    for (let p = 2; p * p <= rest; p++) {
        while (rest % p === 0) {
            factors.push(p);
            rest /= p;
        }
    }
    if (rest > 1) {
        factors.push(rest);
    }
    return factors;
}

function product(numbers) {
    return numbers.reduce((total, n) => total * n, 1);
}

// Two numbers for GCD or LCM: d x m and d x n, with m and n different, at least 2 and
// with nothing in common. Then the GCD is d, the LCM d x m x n, and neither number
// divides the other. Random pairs would mostly have a GCD of 2.
function makePair(level, kind) {
    const [low, high] = kind === 'gcd' ? level.divisor : level.lcmDivisor;
    for (let attempt = 0; attempt < 1000; attempt++) {
        const d = randomInt(low, high);
        const most = Math.floor(level.largest / d);
        if (most < 3) {
            continue;
        }
        const m = randomInt(2, most);
        const n = randomInt(2, most);
        if (m === n || gcd(m, n) !== 1 || d * m < 4 || d * n < 4) {
            continue;
        }
        if (kind === 'lcm' && d * m * n > level.lcm) {
            continue;
        }
        return [d * m, d * n];
    }
    return null;
}

// "24 = 2 x 2 x 2 x 3" for the working
function factorLine(n) {
    return n + ' = ' + primeFactors(n).join(' x ');
}

function makeGcd(level) {
    const pair = makePair(level, 'gcd');
    if (pair === null) {
        return null;
    }
    const [a, b] = pair;
    const answer = gcd(a, b);
    return {
        text: 'GCD (' + a + ', ' + b + ')',
        answer,
        steps: [factorLine(a), factorLine(b), 'GCD = ' + (primeFactors(answer).join(' x ') || '1') + ' = ' + answer],
        difficulty: Math.max(a, b),
    };
}

function makeLcm(level) {
    const pair = makePair(level, 'lcm');
    if (pair === null) {
        return null;
    }
    const [a, b] = pair;
    const answer = (a / gcd(a, b)) * b;
    return {
        text: 'LCM (' + a + ', ' + b + ')',
        answer,
        steps: [factorLine(a), factorLine(b), 'LCM = ' + primeFactors(answer).join(' x ') + ' = ' + answer],
        difficulty: answer,
    };
}

function makePrimes(level) {
    for (let attempt = 0; attempt < 1000; attempt++) {
        const count = randomInt(level.primeCount[0], level.primeCount[1]);
        const factors = [];
        for (let i = 0; i < count; i++) {
            factors.push(pickOne(level.primes));
        }
        factors.sort((x, y) => x - y);
        const n = product(factors);
        if (new Set(factors).size < 2 || n > level.product) {
            continue;
        }
        // The working: divide by the smallest prime, again and again.
        const divisions = [];
        let rest = n;
        for (const p of factors.slice(0, -1)) {
            divisions.push(rest + ' : ' + p + ' = ' + rest / p);
            rest /= p;
        }
        return { text: String(n), answer: factors.join(' x '), steps: [divisions.join(', ')], difficulty: n };
    }
    return null;
}

function makeAverage(level) {
    for (let attempt = 0; attempt < 1000; attempt++) {
        const count = randomInt(level.average[0], level.average[1]);
        const numbers = [];
        for (let i = 0; i < count; i++) {
            numbers.push(randomInt(2, level.averageLargest));
        }
        const total = numbers.reduce((sum, n) => sum + n, 0);
        if (new Set(numbers).size < count || total % count !== 0) {
            continue;
        }
        const answer = total / count;
        return {
            text: 'average of (' + numbers.join(', ') + ')',
            answer,
            steps: ['(' + numbers.join(' + ') + ') : ' + count + ' = ' + total + ' : ' + count + ' = ' + answer],
            difficulty: total,
        };
    }
    return null;
}

const MAKERS = { gcd: makeGcd, lcm: makeLcm, primes: makePrimes, average: makeAverage };

export const factorsType = {
    id: 'factors',
    name: 'Number facts',
    answerHint(settings) {
        return settings.kinds.includes('primes') ? 'Write prime factors smallest first, e.g. 2 x 2 x 3 x 5' : '';
    },
    fields: [
        {
            name: 'kinds', label: 'Kind (pick one or more)', kind: 'multi', default: ['gcd', 'lcm'],
            options: [
                { value: 'gcd', label: 'GCD', hint: 'GCD (24, 36) = 12' },
                { value: 'lcm', label: 'LCM', hint: 'LCM (6, 8) = 24' },
                { value: 'primes', label: '2 x 3', hint: 'prime factors: 60 = 2 x 2 x 3 x 5' },
                { value: 'average', label: 'average', hint: '(12 + 15 + 18) : 3 = 15' },
            ],
        },
        {
            name: 'difficulty', label: 'Difficulty', kind: 'choice', default: 'easy',
            options: [
                { value: 'easy', label: 'Easy', hint: 'numbers up to 30' },
                { value: 'medium', label: 'Medium', hint: 'numbers up to 100' },
                { value: 'hard', label: 'Hard', hint: 'numbers up to 300, more factors' },
            ],
        },
    ],

    validate(settings) {
        if (!Array.isArray(settings.kinds) || settings.kinds.length === 0) {
            return 'Pick at least one kind.';
        }
        if (!settings.kinds.every((kind) => KINDS.includes(kind))) {
            return 'Unknown kind.';
        }
        return LEVELS[settings.difficulty] ? '' : 'Unknown difficulty.';
    },

    title(settings) {
        const names = { gcd: 'GCD', lcm: 'LCM', primes: 'prime factors', average: 'average' };
        return 'Number facts: ' + settings.kinds.map((kind) => names[kind]).join(', ') + ' (' + settings.difficulty + ')';
    },

    // Repeats are skipped here rather than by generateTest, so the kinds keep their turns.
    makeProblem(settings, sheet) {
        const turn = sheet.nextKind || 0;
        sheet.nextKind = turn + 1;
        const kind = settings.kinds[turn % settings.kinds.length];
        sheet.factsUsed ??= new Set();
        let problem = null;
        for (let attempt = 0; attempt < 50; attempt++) {
            problem = MAKERS[kind](LEVELS[settings.difficulty]);
            if (problem === null || !sheet.factsUsed.has(problem.text)) {
                break;
            }
        }
        if (problem !== null) {
            sheet.factsUsed.add(problem.text);
        }
        return problem;
    },
};
