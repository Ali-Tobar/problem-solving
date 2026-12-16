<div align="center">

# Problem Solving — JavaScript & TypeScript

A structured archive of algorithmic exercises from **Codewars**, built to sharpen problem-solving fundamentals, compare time/space trade-offs, and practice clean, type-safe implementations in **JavaScript** and **TypeScript**.

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=000)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=fff)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.13-339933?style=flat-square&logo=nodedotjs&logoColor=fff)
![Codewars](https://img.shields.io/badge/Codewars-61_Solutions-B1361E?style=flat-square&logo=codewars&logoColor=fff)
![Tests](https://img.shields.io/badge/Tests-7%2F7_Passing-2EA44F?style=flat-square)

[Overview](#overview) · [Engineering Highlights](#engineering-highlights) · [Solution Index](#solution-index) · [Quick Start](#quick-start) · [Repository Structure](#repository-structure) · [Roadmap](#roadmap)

</div>

---

## Overview

Rather than treating coding katas as one-off snippets, this repository treats each problem as a small engineering exercise: writing readable code, guarding edge cases, exploring imperative vs. declarative paradigms, and refactoring brute-force approaches into cleaner or faster solutions.

| Track | Platform | Difficulty Breakdown | Total Solutions | Verification | Location |
| --- | --- | --- | --: | --- | --- |
| **JavaScript** | Codewars | `14 × 7 kyu`, `35 × 8 kyu` | **49** | Browser Console (`index.html`) | [`JavaScript/Codewars/`](./JavaScript/Codewars/) |
| **TypeScript** | Codewars | `12 × 8 kyu` | **12** | `tsc --noEmit` & `node --test` (`4/12` tested) | [`TypeScript/src/codewars/`](./TypeScript/src/codewars/) |
| **Total** | **Codewars** | **8 kyu – 7 kyu** | **61** | — | — |

> **Note:** [`TypeScript/src/practice/add.ts`](./TypeScript/src/practice/add.ts) and [`TypeScript/tests/practice/add.test.ts`](./TypeScript/tests/practice/add.test.ts) serve as a baseline setup/test example and are excluded from the kata count above.

---

## Engineering Highlights

Key software engineering practices applied directly across solutions in this repository:

### 1. Complexity & Memory Trade-offs
Several solutions intentionally keep initial working implementations alongside optimized refactors to document algorithmic improvements:

| Kata | Baseline Approach | Optimized Approach | Why It Matters |
| --- | --- | --- | --- |
| [Sum Without Highest & Lowest](./JavaScript/Codewars/8-kyu/03-%20Sum-Without-The-Highest-And-The-Lowest-Number/main.js) | `.sort().slice(1, -1)` — $O(n \log n)$ | `totalSum - min - max` — $O(n)$ | Improves asymptotic time, avoids mutating the input array, and guards non-arrays and `length <= 2` |
| [Price of Mangoes](./TypeScript/src/codewars/8-kyu/price-of-mangoes.ts) | Modulo loop — $O(n)$ | `quantity - Math.floor(quantity / 3)` — $O(1)$ | Replaces linear iteration with a closed-form constant-time calculation |
| [Quarter of the Year](./TypeScript/src/codewars/8-kyu/quarter-of-the-year.ts) | Conditional range branches | `Math.ceil(month / 3)` — $O(1)$ | Simplifies branching logic into a single arithmetic expression |
| [Count Positives / Sum Negatives](./JavaScript/Codewars/8-kyu/11-%20Count-of-positives-sum-of-negatives/script.js) | Intermediate `positivesArray` — $O(n)$ space | Scalar counter + empty/null guard — $O(1)$ space | Eliminates unnecessary array allocation and handles `null` / `[]` inputs |

### 2. Data Structures, Early Exits & Caching
- **Set-based Uniqueness ($O(n)$):** [`Isograms`](./JavaScript/Codewars/7-kyu/09-%20Isograms/script.js) uses a `Set` to detect repeated characters case-insensitively with an immediate early return on the first duplicate.
- **Avoided Redundant Computation:** [`To Square(root) or Not to Square(root)`](./JavaScript/Codewars/8-kyu/14-%20To-Square-Root-Or-Not-To-Square-Root/script.js) caches `const root = Math.sqrt(num)` per iteration instead of invoking `Math.sqrt` twice.
- **Short-Circuit Guard Clauses:** [`You're a square!`](./JavaScript/Codewars/7-kyu/07-%20You%27re%20a%20square%21/script.js) guards negative inputs (`n >= 0 && Number.isInteger(Math.sqrt(n))`) before computing roots.

### 3. Clean Code, Dispatch Patterns & Language Mechanics
- **Lookup Tables Over Branch Chains:** Replaces repetitive `if/else` and `switch` blocks with object maps or array index lookups in [`Basic Mathematical Operations`](./JavaScript/Codewars/8-kyu/13-basic-mathematical-operations/script.js) (using `?? 0` fallback), [`Switch It Up`](./JavaScript/Codewars/8-kyu/27-%20Switch%20It%20Up/script.js), and [`Welcome`](./JavaScript/Codewars/8-kyu/25-%20Welcome/script.js).
- **Multi-Paradigm Fluency:** Compares imperative loops (`for`, `for...of`) with declarative array pipelines (`.map`, `.filter`, `.reduce`, `.find`, spread syntax) in katas such as [`Vowel Count`](./JavaScript/Codewars/7-kyu/01-%20Vowel%20Count/script.js), [`Mumbling`](./JavaScript/Codewars/7-kyu/06-%20Mumbling/script.js), [`List Filtering`](./JavaScript/Codewars/7-kyu/08-%20List%20Filtering/script.js), and [`Exes and Ohs`](./JavaScript/Codewars/7-kyu/10-%20Exes%20and%20Ohs/script.js).
- **Debugging JS/TS Pitfalls:** Diagnosed an Automatic Semicolon Insertion (ASI) bug after `return` in [`Return to Sanity`](./TypeScript/src/codewars/8-kyu/return-to-sanity.ts) and a missing loop counter update causing an infinite loop in [`Unfinished Loop`](./JavaScript/Codewars/8-kyu/32-%20Unfinished%20Loop/script.js).

### 4. Strict TypeScript & Native Unit Testing
- Configured [`tsconfig.json`](./TypeScript/tsconfig.json) with `"strict": true`, `target: "ES2022"`, `module: "Node16"`, and `noEmitOnError: true`.
- Verified TypeScript solutions using Node.js's built-in `node:test` and `node:assert/strict` modules—zero external test framework overhead.

---

## Core Skills Practiced

- **Algorithms & Complexity:** Linear scans, `Set` lookups, min/max reductions, closed-form math simplifications, string & digit transformations
- **JavaScript & TypeScript:** Functional array pipelines (`map`, `filter`, `reduce`, `find`), lookup dispatch, type narrowing (`typeof`, `Number.isInteger`), explicit coercion, strict typing
- **Code Quality & Tooling:** Guard clauses, avoiding input mutation, comparative implementations, `tsc` type-checking, unit testing with `node:test`

---

## Solution Index

### TypeScript — Codewars (12 Katas)

| # | Kata | Tier | Concepts & Techniques | Solution | Unit Tests |
| --: | --- | --- | --- | --- | --- |
| 01 | Even or Odd | 8 kyu | Modulo parity check, explicit return typing | [`even-or-odd.ts`](./TypeScript/src/codewars/8-kyu/even-or-odd.ts) | [`even-or-odd.test.ts`](./TypeScript/tests/codewars/8-kyu/even-or-odd.test.ts) |
| 02 | Return to Sanity | 8 kyu | Debugging Automatic Semicolon Insertion (ASI) | [`return-to-sanity.ts`](./TypeScript/src/codewars/8-kyu/return-to-sanity.ts) | — |
| 03 | Find Nearest Square Number | 8 kyu | `Math.floor` / `Math.ceil` root distance comparison | [`find-nearest-square-number.ts`](./TypeScript/src/codewars/8-kyu/find-nearest-square-number.ts) | [`find-nearest-square-number.test.ts`](./TypeScript/tests/codewars/8-kyu/find-nearest-square-number.test.ts) |
| 04 | Reversed Strings | 8 kyu | `.split("")` vs. spread `[...str]` reversal | [`reversed-strings.ts`](./TypeScript/src/codewars/8-kyu/reversed-strings.ts) | [`reversed-strings.test.ts`](./TypeScript/tests/codewars/8-kyu/reversed-strings.test.ts) |
| 05 | Convert a Boolean to a String | 8 kyu | `String()`, `.toString()`, template literals, ternary | [`convert-a-boolean-to-a-string.ts`](./TypeScript/src/codewars/8-kyu/convert-a-boolean-to-a-string.ts) | [`convert-a-boolean-to-a-string.test.ts`](./TypeScript/tests/codewars/8-kyu/convert-a-boolean-to-a-string.test.ts) |
| 06 | Price of Mangoes | 8 kyu | $O(n)$ loop vs. $O(1)$ arithmetic formula | [`price-of-mangoes.ts`](./TypeScript/src/codewars/8-kyu/price-of-mangoes.ts) | — |
| 07 | Quarter of the Year | 8 kyu | Guard branching vs. `Math.ceil(month / 3)` | [`quarter-of-the-year.ts`](./TypeScript/src/codewars/8-kyu/quarter-of-the-year.ts) | — |
| 08 | Third Angle of a Triangle | 8 kyu | Triangle interior angle sum arithmetic | [`Third angle-of-a-triangle.ts`](./TypeScript/src/codewars/8-kyu/Third%20angle-of-a-triangle.ts) | — |
| 09 | Simple Multiplication | 8 kyu | Parity check with arithmetic scaling | [`simple-multiplication.ts`](./TypeScript/src/codewars/8-kyu/simple-multiplication.ts) | — |
| 10 | Reversed Words | 8 kyu | `.trim()`, `.split()`, `.reverse()`, `.join()` | [`reversed-words.ts`](./TypeScript/src/codewars/8-kyu/reversed-words.ts) | — |
| 11 | Keep Hydrated! | 8 kyu | `Math.floor` hydration calculation | [`keep-hydrated!.ts`](./TypeScript/src/codewars/8-kyu/keep-hydrated!.ts) | — |
| 12 | Filter out the geese | 8 kyu | `Array.prototype.filter()` with `includes()` exclusion | [`filter-out-the-geese.ts`](./TypeScript/src/codewars/8-kyu/filter-out-the-geese.ts) | — |

---

### JavaScript — Codewars 7 kyu (14 Katas)

| # | Kata | Concepts & Techniques | Solution | Browser Folder |
| --: | --- | --- | --- | --- |
| 01 | Vowel Count | Imperative loop vs. `.filter()` vs. `.reduce()` | [`script.js`](./JavaScript/Codewars/7-kyu/01-%20Vowel%20Count/script.js) | [`01- Vowel Count/`](./JavaScript/Codewars/7-kyu/01-%20Vowel%20Count/) |
| 02 | Highest and Lowest | String tokenization, `Number` mapping, `Math.max` / `Math.min` | [`script.js`](./JavaScript/Codewars/7-kyu/02-%20Highest%20and%20Lowest/script.js) | [`02- Highest and Lowest/`](./JavaScript/Codewars/7-kyu/02-%20Highest%20and%20Lowest/) |
| 03 | Square Every Digit | Digit squaring via `.map()` vs. `for...of` accumulation | [`script.js`](./JavaScript/Codewars/7-kyu/03-%20Square%20Every%20Digit/script.js) | [`03- Square Every Digit/`](./JavaScript/Codewars/7-kyu/03-%20Square%20Every%20Digit/) |
| 04 | Descending Order | Numeric digit sorting (`Number` vs. `parseInt`) | [`script.js`](./JavaScript/Codewars/7-kyu/04-%20Descending%20Order/script.js) | [`04- Descending Order/`](./JavaScript/Codewars/7-kyu/04-%20Descending%20Order/) |
| 05 | Get the Middle Character | Even/odd length handling and index slicing | [`script.js`](./JavaScript/Codewars/7-kyu/05-%20Get%20the%20Middle%20Character/script.js) | [`05- Get the Middle Character/`](./JavaScript/Codewars/7-kyu/05-%20Get%20the%20Middle%20Character/) |
| 06 | Mumbling | Index-based `.repeat()`, spread syntax, template literals | [`script.js`](./JavaScript/Codewars/7-kyu/06-%20Mumbling/script.js) | [`06- Mumbling/`](./JavaScript/Codewars/7-kyu/06-%20Mumbling/) |
| 07 | You're a square! | Short-circuit negative guard and perfect-square checks | [`script.js`](./JavaScript/Codewars/7-kyu/07-%20You%27re%20a%20square%21/script.js) | [`07- You're a square!/`](./JavaScript/Codewars/7-kyu/07-%20You%27re%20a%20square%21/) |
| 08 | List Filtering | Type narrowing (`typeof === "number"`, `Number.isInteger`) | [`script.js`](./JavaScript/Codewars/7-kyu/08-%20List%20Filtering/script.js) | [`08- List Filtering/`](./JavaScript/Codewars/7-kyu/08-%20List%20Filtering/) |
| 09 | Isograms | Case-insensitive `Set` lookup with early return | [`script.js`](./JavaScript/Codewars/7-kyu/09-%20Isograms/script.js) | [`09- Isograms/`](./JavaScript/Codewars/7-kyu/09-%20Isograms/) |
| 10 | Exes and Ohs | Character frequency counting (`for...of`, `split`, `filter`) | [`script.js`](./JavaScript/Codewars/7-kyu/10-%20Exes%20and%20Ohs/script.js) | [`10- Exes and Ohs/`](./JavaScript/Codewars/7-kyu/10-%20Exes%20and%20Ohs/) |
| 11 | Shortest Word | Word length comparison and `Math.min` | [`script.js`](./JavaScript/Codewars/7-kyu/11-%20Shortest%20Word/script.js) | [`11- Shortest Word/`](./JavaScript/Codewars/7-kyu/11-%20Shortest%20Word/) |
| 12 | Jaden Casing Strings | String splitting and title-style capitalization | [`script.js`](./JavaScript/Codewars/7-kyu/12-%20Jaden%20Casing%20Strings/script.js) | [`12- Jaden Casing Strings/`](./JavaScript/Codewars/7-kyu/12-%20Jaden%20Casing%20Strings/) |
| 13 | Odd or Even | Array reduction and modulo parity check | [`script.js`](./JavaScript/Codewars/7-kyu/13-%20%20Odd%20or%20Even/script.js) | [`13-  Odd or Even/`](./JavaScript/Codewars/7-kyu/13-%20%20Odd%20or%20Even/) |
| 14 | Don't give me five! | Inclusive ranges and digit-string filtering | [`script.js`](./JavaScript/Codewars/7-kyu/14-%20Don't%20give%20me%20five/script.js) | [`14- Don't give me five/`](./JavaScript/Codewars/7-kyu/14-%20Don't%20give%20me%20five/) |

---

### JavaScript — Codewars 8 kyu (35 Katas)

<details>
<summary><strong>Expand all 35 JavaScript 8 kyu solutions</strong></summary>

| # | Kata | Key Focus | Solution | Browser Entry |
| --: | --- | --- | --- | --- |
| 01 | Even or Odd | Modulo & ternary expression | [`script.js`](./JavaScript/Codewars/8-kyu/01-%20Even%20Odd/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/01-%20Even%20Odd/index.html) |
| 02 | Sum of Positives | `for`, `for...of`, and `.reduce()` accumulation | [`script.js`](./JavaScript/Codewars/8-kyu/02-%20Sum%20Of%20Positives/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/02-%20Sum%20Of%20Positives/index.html) |
| 03 | Sum Without Highest & Lowest | $O(n \log n)$ sort vs. $O(n)$ min/max subtraction | [`main.js`](./JavaScript/Codewars/8-kyu/03-%20Sum-Without-The-Highest-And-The-Lowest-Number/main.js) | [`index.html`](./JavaScript/Codewars/8-kyu/03-%20Sum-Without-The-Highest-And-The-Lowest-Number/index.html) |
| 04 | String Repeat | Loop concatenation vs. `String.prototype.repeat()` | [`main.js`](./JavaScript/Codewars/8-kyu/04-%20String-repeat/main.js) | [`index.html`](./JavaScript/Codewars/8-kyu/04-%20String-repeat/index.html) |
| 05 | Convert Number to Reversed Array | String conversion, digit mapping, array reversal | [`main.js`](./JavaScript/Codewars/8-kyu/05-%20Convert-number-to-reversed-array/main.js) | [`index.html`](./JavaScript/Codewars/8-kyu/05-%20Convert-number-to-reversed-array/index.html) |
| 06 | Counting Sheep | Strict boolean counting (`=== true`) | [`main.js`](./JavaScript/Codewars/8-kyu/06-%20Counting%20sheep/main.js) | [`index.html`](./JavaScript/Codewars/8-kyu/06-%20Counting%20sheep/index.html) |
| 07 | Get Opposite | Additive inverse arithmetic | [`script.js`](./JavaScript/Codewars/8-kyu/07-%20Get%20opposite/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/07-%20Get%20opposite/index.html) |
| 08 | Returning Negative | Sign normalization with zero/negative handling | [`script.js`](./JavaScript/Codewars/8-kyu/08-%20Returning%20negative/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/08-%20Returning%20negative/index.html) |
| 09 | Jenny's Secret Message | Conditional ordering fix for special case | [`script.js`](./JavaScript/Codewars/8-kyu/09-%20Jenny%27s%20secret/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/09-%20Jenny%27s%20secret/index.html) |
| 10 | A Needle in the Haystack | Linear loop vs. `Array.prototype.indexOf()` | [`script.js`](./JavaScript/Codewars/8-kyu/10-%20A%20Needle%20In%20The%20HayStack/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/10-%20A%20Needle%20In%20The%20HayStack/index.html) |
| 11 | Count Positives / Sum Negatives | $O(1)$ space optimization & null/empty array guard | [`script.js`](./JavaScript/Codewars/8-kyu/11-%20Count-of-positives-sum-of-negatives/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/11-%20Count-of-positives-sum-of-negatives/index.html) |
| 12 | Double Char | `.map()` + `.repeat()` vs. `for...of` string builder | [`script.js`](./JavaScript/Codewars/8-kyu/12-%20Double%20Char/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/12-%20Double%20Char/index.html) |
| 13 | Basic Mathematical Operations | `if/else`, `switch`, and object lookup dispatch | [`script.js`](./JavaScript/Codewars/8-kyu/13-basic-mathematical-operations/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/13-basic-mathematical-operations/index.html) |
| 14 | To Square(root) or Not to Square(root) | Loop vs. `.map()` and caching `Math.sqrt` result | [`script.js`](./JavaScript/Codewars/8-kyu/14-%20To-Square-Root-Or-Not-To-Square-Root/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/14-%20To-Square-Root-Or-Not-To-Square-Root/index.html) |
| 15 | Count by X | `for` loop vs. `Array.from` sequence generation | [`script.js`](./JavaScript/Codewars/8-kyu/15-%20Count%20By%20X/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/15-%20Count%20By%20X/index.html) |
| 16 | Remove String Spaces | Manual scan vs. `split/join` vs. `replaceAll` | [`script.js`](./JavaScript/Codewars/8-kyu/16-%20Remove-String-Spaces/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/16-%20Remove-String-Spaces/index.html) |
| 17 | Invert Values | Loop sign inversion vs. `.map((n) => -n)` | [`script.js`](./JavaScript/Codewars/8-kyu/17-%20Invert-Values/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/17-%20Invert-Values/index.html) |
| 18 | Convert Boolean to 'Yes' or 'No' | Conditional branching vs. ternary operator | [`script.js`](./JavaScript/Codewars/8-kyu/18-%20Convert-boolean-values-to-strings-%27Yes%27-or-%27No%27/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/18-%20Convert-boolean-values-to-strings-%27Yes%27-or-%27No%27/index.html) |
| 19 | Reversing Words in a String | `.trim()`, `.split()`, `.reverse()`, `.join()` | [`script.js`](./JavaScript/Codewars/8-kyu/19-%20Reversing-Words-in-a-String/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/19-%20Reversing-Words-in-a-String/index.html) |
| 20 | Keep Hydrated | `Math.floor` rate calculation | [`script.js`](./JavaScript/Codewars/8-kyu/20-%20Keep%20Hydrated/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/20-%20Keep%20Hydrated/index.html) |
| 21 | Convert a Number to a String | `.toString()`, `String()`, concatenation, template literal | [`script.js`](./JavaScript/Codewars/8-kyu/21-%20Convert%20a%20Number%20to%20a%20String/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/21-%20Convert%20a%20Number%20to%20a%20String/index.html) |
| 22 | Calculate Average | Loop vs. `.reduce()` with empty-array guard | [`script.js`](./JavaScript/Codewars/8-kyu/22-%20Calculate%20average/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/22-%20Calculate%20average/index.html) |
| 23 | Convert a String to a Number | `Number()`, unary `+`, `parseInt(str, 10)`, numeric coercion | [`script.js`](./JavaScript/Codewars/8-kyu/23-%20Convert%20a%20String%20to%20a%20Number/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/23-%20Convert%20a%20String%20to%20a%20Number/index.html) |
| 24 | Count the Monkeys | `for` loop vs. `Array.from` range builder | [`script.js`](./JavaScript/Codewars/8-kyu/24-%20Count%20The%20Monkeys/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/24-%20Count%20The%20Monkeys/index.html) |
| 25 | Welcome | Dictionary lookup with English fallback | [`script.js`](./JavaScript/Codewars/8-kyu/25-%20Welcome/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/25-%20Welcome/index.html) |
| 26 | Sentence Smash | String trimming and word concatenation | [`script.js`](./JavaScript/Codewars/8-kyu/26-%20Sentence%20Smash/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/26-%20Sentence%20Smash/index.html) |
| 27 | Switch It Up | `switch` vs. array index lookup vs. object map | [`script.js`](./JavaScript/Codewars/8-kyu/27-%20Switch%20It%20Up/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/27-%20Switch%20It%20Up/index.html) |
| 28 | Do I Get a Bonus? | Conditional multiplier and template formatting | [`script.js`](./JavaScript/Codewars/8-kyu/28-%20Do%20I%20Get%20A%20Bonus/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/28-%20Do%20I%20Get%20A%20Bonus/index.html) |
| 29 | Remove Exclamation Mark from End | `.endsWith()` and `.slice(0, -1)` | [`script.js`](./JavaScript/Codewars/8-kyu/29-%20Exclamation%20marks/index/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/29-%20Exclamation%20marks/index/index.html) |
| 30 | Are You Playing Banjo? | `.charAt(0)` vs. `.toLowerCase().startsWith()` | [`script.js`](./JavaScript/Codewars/8-kyu/30-%20Are%20You%20Playing%20Banjo/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/30-%20Are%20You%20Playing%20Banjo/index.html) |
| 31 | Removing Elements | Index modulo, step-2 loop (`i += 2`), `.filter()` | [`script.js`](./JavaScript/Codewars/8-kyu/31-%20Removing%20Elements/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/31-%20Removing%20Elements/index.html) |
| 32 | Unfinished Loop — Bug Fixing #1 | Fixing missing loop increment update | [`script.js`](./JavaScript/Codewars/8-kyu/32-%20Unfinished%20Loop/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/32-%20Unfinished%20Loop/index.html) |
| 33 | Transportation on Vacation | Tiered discount conditions & nested ternary | [`script.js`](./JavaScript/Codewars/8-kyu/33-%20Transportation%20On%20Vacation/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/33-%20Transportation%20On%20Vacation/index.html) |
| 34 | Exclusive OR (XOR) | Inequality, explicit `Boolean()` coercion, logical ops | [`script.js`](./JavaScript/Codewars/8-kyu/34-%20Exclusive%20Xor%20Operator/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/34-%20Exclusive%20Xor%20Operator/index.html) |
| 35 | Find the First Non-Consecutive Number | Adjacent index comparison (`for` loop vs. `.find()`) | [`script.js`](./JavaScript/Codewars/8-kyu/35-%20Find%20the%20first%20non%20consecutive%20number/script.js) | [`index.html`](./JavaScript/Codewars/8-kyu/35-%20Find%20the%20first%20non%20consecutive%20number/index.html) |

</details>

---

## Quick Start

### TypeScript (Node.js `>= 20.13.0`)

```bash
cd TypeScript
npm install
npm run typecheck
npm test
```

| Command | Description |
| --- | --- |
| `npm run typecheck` | Run strict TypeScript type-checking (`tsc -p tsconfig.json --noEmit`) |
| `npm run build` | Compile `src/` and `tests/` into `dist/` |
| `npm test` | Build and execute unit tests via Node's native test runner (`node --test`) |

### JavaScript (Zero-Setup Browser Runner)

1. Navigate to any kata directory under [`JavaScript/Codewars/`](./JavaScript/Codewars/).
2. Open `index.html` in a browser and check **DevTools Console** for `console.log` output, or execute the `.js` file directly with `node`.

---

## Repository Structure

```text
problem-solving/
├── JavaScript/
│   ├── Codewars/
│   │   ├── 7-kyu/                       # 14 katas (index.html + script.js)
│   │   │   └── 14- Don't give me five/ # JavaScript 7 kyu kata
│   │   └── 8-kyu/                       # 35 katas (index.html + script.js / main.js)
│   └── Practice/                        # Reserved for standalone JS exercises
├── TypeScript/
│   ├── src/
│   │   ├── codewars/
│   │   │   └── 8-kyu/                   # 12 strict TypeScript kata solutions
│   │   │       └── filter-out-the-geese.ts
│   │   └── practice/                    # Setup baseline (add.ts)
│   ├── tests/
│   │   ├── codewars/8-kyu/
│   │   │   └── filter-out-the-geese.test.ts
│   │   └── practice/                    # Setup baseline test (add.test.ts)
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

---

## Roadmap

- [ ] Expand `node:test` unit test coverage across all TypeScript kata solutions (including edge cases)
- [ ] Progress into **6 kyu** and **5 kyu** challenges (hash maps, two pointers, recursion, sliding window)
- [ ] Populate `JavaScript/Practice/` and `TypeScript/src/practice/` with standalone data-structure & algorithm drills
- [ ] Document Big-O time/space complexity annotations inline on multi-approach solutions

---

<div align="center">

Maintained by **[Ali Tobar](https://github.com/Ali-Tobar)**

</div>
