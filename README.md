# ecommercestore
This repository contains the group assignment for the course COMP.SE.200 - Software Testing
## Contributing to this project
* Install [Node.js]
* Clone the repository: 'git clone git@github.com/theseamuffin/ecommercestore.git'
* Install dependencies 'npm install'
* Create a branch for your work, named after the task (e.g. `units-tests-for-get`).
* Write tests in `test/`. Planned tests go in `test/planned/`; AI-assisted suites go in `test/ai-assisted/` and use the `AI-<function>.test.js` naming pattern (e.g. `AI-add.test.js`).
* Run the tests and check coverage before pushing.
* Open a pull request (draft first if the work is not finished), then link the related issue and ask a team member to review it.
* Check that GitHub Actions and Coveralls pass, or explain in PR why a failure is expected.

## Running the tests
Run these commands from the repository root:

* Run the full test suite: `npm test`
* Run the full test suite and generate coverage reports: `npm run coverage`
* Run one test file: `npx mocha test/planned/add.test.js`

The coverage command excludes `src/.internal/**` and generates text and LCOV reports.

## Test conventions
* Tests use Mocha, Chai's `expect`, and `testdouble` for stubbing dependencies.
* Test names follow `<Function>-NN <description>` (e.g. `Add-01 adds positive numbers`).

## Tested functions
add, reduce, toString, toFinite, get, every, drop, at, castArray, isEmpty
AI-assisted suites exist for 'add' and 'drop'

## Technologies
Node.js, npm, Mocha, Chai, testdouble, c8 (coverage), GitHub Actions, Coveralls, GitHub

## Team
Meri & Ej

## Badges
[![Coverage Status](https://coveralls.io/repos/github/theseamuffin/ecommercestore/badge.svg?branch=main)](https://coveralls.io/github/theseamuffin/ecommercestore?branch=main)

## Purpose of this repository

This is a project template for students participating in Software Testing course
at Tampere University.

The repository only contains the source code that is under testing, `package.json` skeleton
and LICENSE file.

Source code folder contains a separate license file that must **NOT** be removed under any circumstances!
Removing this license file directly violates terms and conditions of the software under testing.
Individuals who remove or modify the license file will also carry the consequences.
