# DiscreteLab

**An Interactive Discrete Mathematics Learning Application**

DiscreteLab is a web-based learning tool that lets students enter their own values and instantly see the correct result together with the mathematical solution, step by step. It was developed as a final project for Discrete Mathematics and runs entirely in the browser, with no installation, no server and no internet connection required.

**Live demo:** <https://ry-cr8.github.io/discreteLab/>

![DiscreteLab overview page](screenshots/overview.png)

---

## Table of Contents

- [Features](#features)
- [Modules](#modules)
- [Screenshots](#screenshots)
- [Mathematical Concepts Applied](#mathematical-concepts-applied)
- [Input Guide](#input-guide)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Testing](#testing)
- [Limitations](#limitations)
- [Project Information](#project-information)
- [References](#references)

---

## Features

- **Four interactive modules** covering sets, number-theory algorithms, logic, and sorting and searching.
- **Step-by-step solutions** for the Euclidean algorithm (GCD), LCM, factorial, prime testing, bubble sort, selection sort, linear search and binary search.
- **Visual output**, including a bar chart for the sorting algorithms and a truth table for logic expressions.
- **Input validation** with clear error messages that explain what to correct, instead of showing a wrong answer.
- **Principle notes** in every module that explain the mathematics behind the results.
- **Responsive and accessible design** that works on desktop and mobile screens, with keyboard support.
- **Fully offline**: no external libraries, fonts or network requests.

## Modules

| #   | Module                        | Operations                                                                                                         |
| --- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 1   | **Set Operations**            | Union, intersection, difference (A − B and B − A), subset check, power set                                         |
| 2   | **Mathematical Algorithms**   | Greatest common divisor (Euclidean algorithm), least common multiple, factorial, prime number checker              |
| 3   | **Logic and Boolean Algebra** | AND, OR, NOT, implication, biconditional, truth table generator, logical equivalence checker (with counterexample) |
| 4   | **Sorting and Searching**     | Bubble sort, selection sort, linear search, binary search                                                          |

## Screenshots

|             Set Operations              |             Mathematical Algorithms              |
| :-------------------------------------: | :----------------------------------------------: |
| ![Set Operations](screenshots/sets.png) | ![Mathematical Algorithms](screenshots/math.png) |

|              Logic and Boolean Algebra              |               Sorting and Searching               |
| :-------------------------------------------------: | :-----------------------------------------------: |
| ![Logic and Boolean Algebra](screenshots/logic.png) | ![Sorting and Searching](screenshots/sorting.png) |

## Mathematical Concepts Applied

**Set Operations**

- Union A ∪ B, intersection A ∩ B and difference A − B.
- Subsets, with ∅ as a subset of every set.
- Power set P(A), where |P(A)| = 2ⁿ for a set of n elements.

**Mathematical Algorithms**

- Euclidean algorithm: gcd(a, b) = gcd(b, a mod b), repeated until the remainder is 0.
- lcm(a, b) = |a · b| / gcd(a, b).
- Factorial n! = n · (n − 1) · … · 1, with 0! = 1.
- Prime testing by trial division up to ⌊√n⌋.

**Logic and Boolean Algebra**

- Truth tables with 2ⁿ rows for n variables.
- Implication p → q ≡ ¬p ∨ q, and the biconditional.
- Logical equivalence, including De Morgan's laws and the contrapositive.
- Operator precedence: NOT, then AND, then OR, then implication, then biconditional.

**Sorting and Searching**

- Bubble sort: O(n²) worst case, O(n) best case with early exit.
- Selection sort: O(n²) in all cases, at most n − 1 swaps.
- Linear search: O(n).
- Binary search: O(log n), on a sorted list (the application sorts a copy first and says so).

## Input Guide

| Module  | Accepted input                                                                                                                                                                                                                                     |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sets    | Comma-separated elements, such as `1, 2, 3` or `apple, banana`. Math notation `{1, 2, 3}` is also accepted. Use `∅` or `{}` for the empty set. Elements are compared exactly as typed (`1` and `01` are different, and `A` and `a` are different). |
| Math    | Whole numbers. Factorial: 0 to 200. Prime checker: −1,000,000,000 to 1,000,000,000.                                                                                                                                                                |
| Logic   | Variables are single letters A–Z. Operators: `AND`, `OR`, `NOT`, `->`, `<->`. Also accepted: `&`, `&&`, `∧`, `\|`, `\|\|`, `∨`, `!`, `¬`, `~`, `=>`, `<=>`, `→`, `↔`, `TRUE`, `FALSE`. Parentheses are supported. Up to 5 distinct variables.      |
| Sorting | Up to 20 comma-separated numbers, such as `8, 3, 5, 1, 9, 2`. A target number is needed for searching.                                                                                                                                             |

**Example inputs**

| Module  | Input                              | Result                                         |
| ------- | ---------------------------------- | ---------------------------------------------- |
| Sets    | A = `1, 2, 3, 4`, B = `3, 4, 5, 6` | A ∪ B = { 1, 2, 3, 4, 5, 6 }, A ∩ B = { 3, 4 } |
| Math    | `48` and `18`                      | GCD = 6, LCM = 144                             |
| Logic   | `P -> Q` and `NOT P OR Q`          | Logically equivalent                           |
| Sorting | `8, 3, 5, 1, 9, 2`                 | [1, 2, 3, 5, 8, 9]                             |

## Getting Started

### Use it online

Open the live demo: <https://ry-cr8.github.io/discreteLab/>

### Run it locally

No build step or dependency is needed.

```bash
git clone https://github.com/ry-cr8/discreteLab.git
cd discreteLab
```

Then open `index.html` in any modern web browser (Chrome, Edge, Firefox or Safari). The application works without an internet connection.

## Project Structure

```
discreteLab/
├── index.html     # Page structure: sidebar, overview and module pages
├── styles.css     # Visual design, layout and responsive rules
├── app.js         # Application logic: parsing, validation, algorithms and output
├── screenshots/   # Images used in this README
└── README.md
```

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6, no frameworks or libraries)
- GitHub Pages for hosting

## Testing

Each module was tested with more than 8,800 automated checks that simulate a user typing into the page and pressing each button. Random inputs were generated, and every result, including each solution step, was compared with an independent calculation. The tests cover set operations, GCD and LCM, factorials, prime numbers, truth tables for random expressions, logical equivalence with counterexamples, bubble and selection sort pass by pass, and linear and binary search. Invalid and unusual inputs are rejected with a clear message.

## Limitations

- Power sets are limited to 8 elements (256 subsets) to keep the output readable.
- The truth table supports up to 5 variables, and XOR is not supported.
- Sorting accepts up to 20 numbers.
- The application covers four of the six modules suggested in the project guidelines: Graph Theory and Finite Automata are not included.
