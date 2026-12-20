# Math worksheet generator

Makes printable arithmetic worksheets, keeps them in the browser, and checks the answers afterwards.

## How it is meant to be used

1. **Make a test.** Open `index.html`, pick a problem type and its settings, look at the examples,
   choose how many problems, then press **Generate test**.
2. **Print it.** Press **Download test (.txt)** and print the file. It fits an A4 page (80 columns).
   The top shows the test number and its ID: `Test 12    ID: 3f2a...`.
3. **The child solves it on paper.**
4. **Open it again.** Type the test number (`12`) under **Saved tests** and press **Open**. Check that
   the ID on the screen matches the one on the paper, so it is the same test.
5. **Check it.** Type the child's answers into the boxes and press **Check answers**: wrong ones are
   marked with the right answer next to them, and the score is saved with the test.
   **Show answers** shows every answer without marking anything; **Download answers (.txt)** gives
   an answer sheet to print.

Each test remembers how often its answers were seen (checked, shown, downloaded), so you can tell
whether the answers were looked at before the child finished.

Tests are kept in this browser only (localStorage): another browser or computer will not find them.
Numbers go up by one for every new test and are never given twice, even after a test is deleted.

## Problem types

- **One operation (digits):** e.g. `47 x 382`, with the number of digits on each side.
- **Order of operations with brackets:** e.g. `{[(12 + 8) : 4 + 3] x 2 - 5} : 3`.
- **Equations (find a):** e.g. `3 x a + 5 = 26   a = ___`. Built like the order-of-operations
  problems, with one number hidden as `a` (`x` is the multiplication sign, so the unknown is `a`).

For the last two you pick the operations: `+ - x :` are on by default, and you can add squares and
cubes (`7²`, `3³`) and square roots (`√49`). Brackets go from none up to `( ) [ ] { }`.
Easy, medium and hard set how big the numbers and results get.

Every problem works out in whole numbers that are never negative, at every step: divisions are exact,
a subtraction never takes away more than is there, and a root is always of a perfect square.
Each equation has exactly one answer.

A few settings cannot be made, and the page says so: `x` alone with `[ ]` or `{ }` on medium or hard
(the products get too big), and equations with only `+` and `√` on hard with `{ }` (too long for a line).

## Tests

```
npm test
```

The tests work every problem out with their own calculator: the answer must match and every step must
be a whole number that is not negative. For equations they also try every other value of `a` from 0 to
well past the answer, and none may fit. They also check that the text file fits 80 columns, and how
tests are numbered, saved and found.

## Files

- `index.html`, `css/style.css`, `js/app.js`: the page.
- `js/worksheet.js`: makes a test from the settings and turns it into the text file.
- `js/storage.js`: saves, numbers and finds tests in the browser.
- `js/problem-types/`: one file per problem type, listed in `index.js`.
