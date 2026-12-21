# playwright-e2e-tests

End-to-end tests written with [Playwright](https://playwright.dev/) and TypeScript, plus JavaScript practice scripts.

## How to run

```bash
npm ci                        # install the packages
npx playwright install        # download the browsers (first time only)
npx playwright test           # run all tests
npx playwright test --headed  # run with the browser visible
npx playwright test --ui      # run in Playwright's UI mode
npx playwright show-report    # open the last HTML report
```

## Folders

Folders marked *(empty)* have no files yet, so their purpose below is the usual one for that name.

### Tests

| Folder | Purpose |
| --- | --- |
| `tests/` | All tests. Playwright only looks here (`testDir` in the config). |
| `tests/api/` *(empty)* | Tests that call APIs directly, without a browser page. |
| `tests/e2e/` *(empty)* | Full user journeys, such as log in, add to cart, check out. |
| `tests/functional/` *(empty)* | Tests of one feature at a time, such as the login form. |
| `tests/devices/` *(empty)* | Tests for phone and tablet screens. |
| `tests/demo/` *(empty)* | Demo and trial tests. |
| `tests/helpers/` *(empty)* | Shared functions used by many tests. |
| `tests/page-objects/` *(empty)* | One class per page, holding its locators and actions, so a page change is fixed in one place. |
| `tests-examples/` *(empty)* | Sample tests for reference. Not run, because it is outside `tests/`. |

### Supporting folders

| Folder | Purpose |
| --- | --- |
| `config/` *(empty)* | Extra settings, such as one file per environment (QA, staging). |
| `data/` | Test data used by the tests. |
| `resources/` *(empty)* | Files the tests need, such as images or documents to upload. |
| `logs/` *(empty)* | Log files written during runs. |
| `debug/` *(empty)* | Temporary files used while investigating a problem. |
| `.github/workflows/` | GitHub Actions automation. |
| `.vscode/` | VS Code settings for this project. |

### Practice

| Folder | Purpose |
| --- | --- |
| `week1/comments/` | Writing comments and JSDoc. |
| `week1/datatypes/` | Data types, type conversion and falsy values. |
| `week1/operators/` | Operators (`assignment.js` is still empty). |
| `week1/variables/` | `let`, `const` and `var`. |

### Generated (do not edit)

| Folder | Purpose |
| --- | --- |
| `node_modules/` | Installed packages. Recreated by `npm ci`. |
| `playwright-report/` | HTML report of the last run. |
| `test-results/` | Results of the last run, plus any traces and other output from tests. |

## Files

| File | Purpose |
| --- | --- |
| `playwright.config.ts` | Main Playwright settings: test folder, browsers (Chromium, Firefox, WebKit), retries, reporter and traces. |
| `package.json` | Project details and the list of packages it needs. |
| `package-lock.json` | Exact package versions, so every install is the same. Updated by npm; do not edit by hand. |
| `tests/example.spec.ts` | Playwright's sample tests: checks the playwright.dev title and its "Get started" link. |
| `data/constants.json` | For fixed values shared by tests. Empty now; it needs valid JSON (at least `{}`) before a test imports it. |
| `.env` | For private values such as URLs, usernames and passwords. Empty now, and not loaded until `dotenv` is set up in the config. Never commit it. |
| `.env.example` | Template listing the names needed in `.env`, without real values. Empty now. |
| `.gitignore` | Files and folders Git should ignore. **`.env` is not listed yet; add it before saving any secrets.** |
| `.github/workflows/playwright.yml` | Runs the tests on GitHub for pushes and pull requests to `main` or `master`, and saves the report for 30 days. |
| `.vscode/mcp.json` | For MCP servers, which give AI tools in VS Code extra abilities such as controlling a browser. Empty now. |
| `hello.js` | First practice script; prints "Hello world!". |
| `README.md` | This file. |

## Where to put new files

| You are adding | Put it in |
| --- | --- |
| A full user journey test | `tests/e2e/name.spec.ts` |
| A test of one feature | `tests/functional/name.spec.ts` |
| An API test | `tests/api/name.spec.ts` |
| Locators and actions for a page | `tests/page-objects/NamePage.ts` |
| A reusable function | `tests/helpers/name.ts` |
| Test data | `data/name.json` |
| A file to upload in a test | `resources/` |

Test file names must end in `.spec.ts` or `.test.ts`, or Playwright will not find them.
