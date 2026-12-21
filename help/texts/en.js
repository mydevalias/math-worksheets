export default {
    language: 'English',
    pageTitle: 'How to solve it',
    back: 'Back to the worksheets',
    signs: 'On our sheets, x means "times" and : means "divided by".',
    watchOut: 'Watch out!',
    tryIt: 'Now you try',
    showSolution: 'Show the solution',
    another: 'Another one',
    topics: {
        expressions: {
            title: 'What do I do first?',
            idea: 'Socks go on before shoes. Sums have an order too: first brackets, then x and :, and last + and -. If two are equally strong, go from left to right.',
            examples: [
                ['Brackets first. They say: "Do me first!"', 'Then x and :', 'Last, + and -'],
                ['Many brackets? Start with the smallest box, the one in the middle: ( )', 'Then the box around it: [ ]. Inside it, x still goes before -', 'Then the biggest box: { }', 'Now no brackets are left. Finish it!'],
                ['A little 2 means: the number times itself.', 'A little 3 means: use the number three times.', '√ asks: which number times itself makes 9? It is 3. Do these before x and :'],
            ],
            watch: 'Don\'t just start on the left! Here 4 x 5 goes first.',
        },
        equations: {
            title: 'Find the secret number a',
            idea: 'The letter a is a number that is hiding. To find it, walk backwards and undo each step. + and - undo each other. x and : undo each other.',
            examples: [
                ['The last step was + 5. Undo it: take 5 away.', 'Before that came x 3. Undo it: divide by 3. Found it, a is 7!', 'Check: put 7 where a was. It works!'],
            ],
            watch: 'Here a is the part that was taken away. So don\'t add! Do 20 - 8.',
        },
        remainder: {
            title: 'Sharing with some left over',
            idea: 'You have 47 sweets and 5 friends. Everyone gets the same. Some sweets may be left over.',
            examples: [
                ['Give each friend 9. That uses 45 sweets. 10 each would be 50: too many!', 'Count what is left: 2 sweets.', 'Write 9 r 2. The r means "left over".'],
            ],
            watch: 'This is wrong: 7 are left over, but there are only 5 friends. Everyone can get one more! What is left must be smaller than the number you divide by.',
        },
        fractions: {
            title: 'A part of a number',
            idea: 'Think of a pizza. The bottom number says: cut it into this many equal parts. The top number says: take this many parts.',
            examples: [
                ['The bottom is 4: make 4 equal parts. Each part is 5.', 'The top is 3: take 3 parts. That is 15!'],
            ],
            watch: 'Divide by the bottom number, then times the top number. Don\'t swap them!',
        },
        rounding: {
            title: 'Rounding numbers',
            idea: 'Rounding means: go to the nearest easy number. It is like walking to the nearest bus stop.',
            examples: [
                ['47 stands between 40 and 50.', 'Look at the last digit: 7. It is 5 or more, so go up to 50.'],
                ['4738 stands between 4700 and 4800.', 'For hundreds, look at the next digit, the tens: 3. It is less than 5, so go down to 4700.'],
            ],
            watch: 'Right in the middle? Then we go up!',
        },
        roman: {
            title: 'Roman numerals',
            idea: 'Long ago, the Romans wrote numbers with letters. Each letter is worth something. Learn the letters, then put them together.',
            examples: [
                ['A letter worth less comes after one worth more? Add.', 'A letter worth less comes before one worth more? Take it away.', 'To write a number, split it first: 40 and 7. Write each part, then join them.'],
            ],
            watch: 'Never write the same letter four times. 4 is IV, not IIII.',
        },
    },
};
