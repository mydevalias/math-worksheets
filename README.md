# Math worksheet generator

Makes printable arithmetic worksheets, keeps them in the browser, and checks the answers afterwards.

## How it is meant to be used

1. **Make a test.** Open `index.html`, pick a problem type and its settings, look at the examples,
   choose how many problems, then press **Generate test**.
2. **Print it.** Press **Download test (.txt)** and print the file. It always fits one A4 page
   (80 columns, 60 lines); if more problems are asked for than fit, the page says how many do.
   Free space is shared out as blank lines under each problem, so fewer problems leave more room to work.
   The top shows the test number and its ID: `Test 12    ID: 3f2a...`.
3. **The child solves it on paper.**
4. **Open it again.** Type the test number (`12`) under **Saved tests** and press **Open**. Check that
   the ID on the screen matches the one on the paper, so it is the same test.
5. **Check it.** Type the child's answers into the boxes and press **Check answers**: wrong ones are
   marked with the right answer next to them, and the score is saved with the test.
   **Show answers** shows every answer without marking anything; **Download answers (.txt)** gives
   an answer sheet to print, and **Download answers with working (.txt)** one that explains each
   answer step by step (A4 pages, separated by page breaks; a problem's working is never split).

The flags in the top right change the language of the whole page, the sheets and the help: English,
Chinese, Spanish, Hindi, Romanian or German. The choice is remembered in this browser. A test keeps the
language it was made in.

Tests are kept in this browser only (localStorage): another browser or computer will not find them.
Numbers go up by one for every new test and are never given twice, even after a test is deleted.

## Problem types

The page shows them by topic: Calculate, Brackets and equations, Numbers, Fractions, decimals and
percent, Measures and Thinking.

- **One operation (digits):** e.g. `47 x 382`, with the number of digits on each side. Pick one or more
  of `+ - x :`; they are used about equally, and `-` and `:` put the longer number first. For `+` and `-` you can ask for problems with or without carrying (borrowing).
- **Times tables:** only the tables you pick (2 to 12), with `x`, `:` or both, e.g. `7 x 8`, `56 : 7`.
  Every fact comes once before any repeats. `x` can also be shown as groups of dots, `●●●● ●●●● ●●●●`.
- **Adding a list of numbers:** 3 to 6 numbers, e.g. `546 + 462 + 795 + 431`, to add in columns. Easy has
  at least one carry, medium carries in the ones and tens, hard mixes 2 to 4 digits and carries in every column.
- **Times and divided by 10, 100, 1000:** `47 x 100 = 4700`, `3500 : 10 = 350`. Divisions are exact, and on
  medium and hard many numbers have a 0 inside or at the end (`305 x 100`). Every sign and power take turns.
- **Negative numbers:** `4 - 9 = -5`, `5 - (-3) = 8`, `-12 : (-3) = 4`. Every problem has a negative number
  in it or as its answer; a negative after a sign is in brackets. The answer boxes get a keyboard with a minus.
- **Missing number:** `a + 35 = 82`, `48 : a = 6`: one operation, a gentler step before equations.
  Pick one or more of `+ - x :`. Or hide the sign instead, `12 ? 3 = 4`: only one of the four signs fits
  (never `2 ? 2 = 4`), and the signs come equally often in a mixed order.
- **Order of operations with brackets:** e.g. `{[(12 + 8) : 4 + 3] x 2 - 5} : 3`.
- **Put in the brackets:** a task of order of operations: `3 + 4 x 5 = 35`, answered `(3 + 4) x 5`. One
  pair of brackets, and only one place for it gives the result (every place is tried).
- **Equations (find a):** e.g. `3 x a + 5 = 26   a = ___` (`x` is the multiplication sign, so the
  unknown is `a`). On harder levels `a` sits deeper, so it takes more steps to undo.
- **Division with remainder:** `47 : 5 = 9 r 2` (typed as `9 r 2`, `9r2` or `9 rest 2`).
- **Fractions:** a fraction of a number, `3/4 of 20 = 15`; simplifying, `12/18 = 2/3` (never already
  simplest, never a whole number); or adding and subtracting, `1/3 + 1/6 = 1/2`, with one denominator on
  easy, one a multiple of the other on medium and neither on hard. Answers are in simplest form, between 0 and 1.
- **Place value:** `value of 7 in 4738 = 700` (no digit twice, so one answer; the places take turns), or
  expanded form, `4038 = 4000 + 30 + 8`, often with a 0 on medium and hard.
- **Number facts:** `GCD (24, 36) = 12`, `LCM (6, 8) = 24`, prime factors `60 = 2 x 2 x 3 x 5` and
  `average of (12, 15, 18) = 15`, one kind or several taking turns. Neither number of a GCD or LCM divides
  the other, the GCD is at least 2, beyond easy the LCM is never just the product, and averages are whole.
- **Decimals:** `2.5 + 1.7`, `3.5 - 1.27`, `0.4 x 0.3 = 0.12`, `1.2 : 0.3 = 4`, worked out exactly. Sheets write
  decimals with a point or a comma, as the language does or as picked; either is accepted as an answer.
  Hard has the classic traps: different numbers of decimal places, and decimal times decimal.
- **Percent:** `25% of 80 = 20` (always a whole answer), `3/4 = 75 %` and `40% = 2/5` (simplest form). Easy
  uses 10, 20, 25 and 50%, medium the usual ones like 15 and 75%, hard any other percent.
- **Rounding:** `4768 to the nearest 100 = 4800`, including the tricky half-way and carry-over cases.
- **Compare:** `7 x 8 ? 72 - 15`, answered with `<`, `>` or `=`; the two sides are close, or on easy
  have the same digits in other places.
- **Number patterns:** `4, 7, 10, 13, 16, a`; harder ones double, halve or change the step.
- **Converting units:** `3 m 45 cm = ___ cm` for length, mass, capacity and time.
- **Time:** adding times, `2 h 45 min + 1 h 30 min = 4 h 15 min`, and how long from one time to another,
  `from 14:45 to 16:20 = 95 min`. Both always pass a full hour; easy uses quarter hours, hard any minute.
- **Perimeter and area:** of rectangles and squares, mixed on one sheet as they are easily confused, and
  the other side of a rectangle from its area or perimeter. A rectangle never has equal sides, and a missing
  side is always whole.
- **Roman numerals:** `47 = XLVII` and back.
- **Word problems:** a random problem from a growing set, in English, Chinese, Spanish, Hindi,
  Romanian or German. Each one is printed on its own A4 page, with room to work and a line for the answer.
- **Brain teasers:** trick questions (easy) and classic puzzles (medium and hard), one per A4 page, in the
  same six languages.

### How the order-of-operations problems are made

They are written the way a teacher would: first the shape (which operations go where), then the
numbers, worked backwards from the answer (`36 -> 4 x 9 -> 4 x (15 - 6)`). So, by construction:

- every step is a whole number of at least 1; divisions are exact; there is no `x 1`, `: 1` or `+ 0`;
- brackets are only where they change the result (never `13 + (10 x 4)`);
- when `+`/`-` and `x`/`:` are both picked, every problem has a trap: working strictly left to right
  gives a wrong answer (`3 + 4 x 5`);
- the expression is worked out in the order it is read, so easy problems stay within the times tables
  at every step, as a child would do them;
- across a sheet every operation turns up about equally often, no two problems have the same shape
  (when there are enough shapes), and problems go from easier to harder.

`+ - x :` are on by default; squares and cubes (`7²`, `3³`) and square roots (`√49`) can be added.
Two settings are refused with a message: brackets with only `+` or only `x` (they would change
nothing), and `( ) [ ] { }` on easy with only `+` and `x` (the numbers outgrow the times tables).

### Word problems

There are four levels. Extra hard is for ages 12 to 14 (ratios, speed, percent changes, mixtures, area and
volume) and is written for this page. The other three are adapted from [GSM8K](https://github.com/openai/grade-school-math) (OpenAI, MIT licence, included
as `js/word-problems/LICENSE-GSM8K.txt`): shorter and simpler wording, metric units, and the solution split
into small steps. The numbers and the answers are the original ones; the currency and a few things in the
stories change with the language.

Each problem is one file in `js/word-problems/problems/`, named after its number in GSM8K
(our own start at 10001), with its sums
(shared by all languages) and its words in every language. `js/word-problems/index.js` says which problems
each level has; the page loads that list and then only the problems it picks. To add one, write its file and
put its number in the index. The tests check that every language is there, uses the same numbers, and has a
step for each sum.

### Brain teasers

The easy ones are trick questions written for this page (the candles, the snail in the well, the
fence posts). The medium and hard ones are retold from two books by Henry Ernest Dudeney,
[Amusements in Mathematics](https://www.gutenberg.org/ebooks/16713) (1917) and
[The Canterbury Puzzles](https://www.gutenberg.org/ebooks/27635) (1907), both public domain and on
Project Gutenberg. They are retold in plain words, with metric units and the local currency; puzzles that
need a picture or old British money are left out. Each puzzle is one file in `js/puzzles/problems/`, which
names its source, with the answer and the words in every language; `js/puzzles/index.js` lists them by level.

## Help for children

`help/` explains the harder types (order of operations, equations, division with remainder, fractions,
rounding, Roman numerals) in very simple words, in English, Chinese, Spanish, Hindi, Romanian and German. The page links to
the right section with **How do I solve these?**. The maths is in `help/topics.js`, shared by all
languages; the words are in `help/texts/`, one file per language. To add a language, copy `en.js`,
translate it and list it in `help/texts/index.js`; the tests check that no sentence is missing.

## Tests

```
npm test
```

The tests check every rule above with their own calculator, for every combination of settings:
the answer and every step, the times tables on easy, that removing any pair of brackets changes the
result, the left-to-right trap, balance and order across a sheet, that every line of working is right,
and for equations that no other `a` fits. Each new type is checked the same way (remainders below the
divisor, correct rounding, Roman numerals read back, unit amounts). They also check that every type's
sheet fits one A4 page, and how tests are numbered, saved and found.

## Files

- `index.html`, `css/style.css`, `js/app.js`: the page.
- `js/worksheet.js`: makes a test from the settings and turns it into the text file.
- `js/storage.js`: saves, numbers and finds tests in the browser.
- `js/language.js`, `flags/`: the flags, and the language that was picked.
- `js/texts/`: the words of the page in every language except English, which is in the code itself.
- `js/word-problems/`: the word problems, one file each, and their index.
- `js/puzzles/`: the brain teasers, one file each, and their index.
- `js/problem-types/`: one file per problem type, listed in `index.js`;
  `expression-builder.js` builds the order-of-operations problems and equations.
