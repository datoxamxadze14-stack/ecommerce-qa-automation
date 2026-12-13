# E-commerce QA Automation Framework

## Project Overview

This is a QA portfolio project focused on Manual Testing and Test Automation using Playwright and TypeScript.

The project tests the SauceDemo e-commerce application, covering login, product sorting, shopping cart functionality, and the checkout process.

## Technologies

- Playwright
- TypeScript
- Node.js
- Git and GitHub
- GitHub Actions
- Visual Studio Code

## Automated Test Coverage

- Login with valid credentials
- Login with invalid credentials
- Add a product to the cart
- Verify cart contents
- Sort products by price (low to high)
- Validate checkout form errors
- Complete an order successfully

## Manual Testing Results

| Metric | Result |
|---|---:|
| Total test cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Blocked | 0 |
| Not Executed | 0 |

## Automated Testing Results

| Metric | Result |
|---|---:|
| Test executions | 21 |
| Passed | 21 |
| Failed | 0 |
| Browsers | Chromium, Firefox, WebKit |

*These results represent the documented test runs for this portfolio project.*

## Project Structure

- `tests/` — automated test scenarios
- `pages/` — Page Object Model classes
- `docs/` — test plan, test cases, bug report template, and execution report
- `.github/workflows/` — GitHub Actions CI workflow

## How to Run

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Run the tests:

```bash
npx playwright test
```

Open the HTML report:

```bash
npx playwright show-report
```

## QA Skills Demonstrated

- Manual test case design and execution
- Positive and negative testing
- Page Object Model (POM)
- Playwright automation with TypeScript
- Cross-browser testing
- Assertions and validation
- Git version control
- Continuous Integration with GitHub Actions
- QA documentation and test reporting

## Application Under Test

[SauceDemo](https://www.saucedemo.com/)

## GitHub Repository

[View the project](https://github.com/datoxamxadze14-stack/ecommerce-qa-automation)

---

**Project Type:** QA Portfolio Project  
**Focus:** Manual QA and Automation QA