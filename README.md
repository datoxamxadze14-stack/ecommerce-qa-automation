# E-commerce QA Automation Framework

## Project Overview

This is a QA portfolio project demonstrating Manual Testing, UI Test Automation, API Testing, and Continuous Integration.

The project tests the [SauceDemo](https://www.saucedemo.com/) e-commerce application using Playwright and TypeScript. It also includes API tests using Postman and Newman against the Fake Store API.

## Technologies

- Playwright
- TypeScript
- Node.js
- Postman
- Newman
- Git and GitHub
- GitHub Actions
- Visual Studio Code

## UI Automated Test Coverage

- Login with valid credentials
- Login with invalid credentials
- Add a product to the shopping cart
- Verify cart contents
- Sort products by price (low to high)
- Validate checkout form errors
- Complete an order successfully
- Cross-browser testing with Playwright

## API Test Coverage

The API test collection covers the following scenarios:

- **Get All Products:** Verify the HTTP status and validate the returned product data.
- **Get Single Product:** Verify the response status and the expected product details.
- **Create Product:** Submit a POST request and validate the response data.

API tests are executed with Newman using a Postman collection.

**Note:** The Fake Store API is a demo service. A successful create-product response does not necessarily mean the new product is permanently stored.

## Manual Testing Results

| Metric | Result |
|---|---:|
| Total test cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Blocked | 0 |
| Not Executed | 0 |

## Automated Testing Results

### UI Tests

| Metric | Result |
|---|---:|
| Test executions | 21 |
| Passed | 21 |
| Failed | 0 |

### API Tests

| Metric | Result |
|---|---:|
| API requests | 3 |
| Assertions passed | 10 |
| Assertions failed | 0 |

These results reflect the documented test runs for this portfolio project.

## Continuous Integration

GitHub Actions automatically runs the UI and API test suites when changes are pushed or pull requests are opened for the configured branches.

The workflow includes:

- Installing Node.js dependencies
- Installing Playwright browsers
- Running Playwright UI tests
- Running Newman API tests
- Uploading the Playwright HTML report as a workflow artifact

## Project Structure

```text
ecommerce-qa-automation/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── docs/
│   ├── API-Test-Report.md
│   ├── Bug-Report-Template.md
│   ├── Test-Cases.md
│   ├── Test-Execution-Report.md
│   └── Test-Plan.md
├── pages/
├── tests/
├── E-commerce API Testing.postman_collection.json
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

The `tests/`, `pages/`, and `docs/` directories contain the UI test scenarios, Page Object Model classes, and QA documentation.

## How to Run

### 1. Install dependencies

```bash
npm ci
```

### 2. Install Playwright browsers

```bash
npx playwright install
```

### 3. Run UI tests

```bash
npm test
```

### 4. Open the Playwright HTML report

```bash
npx playwright show-report
```

### 5. Run API tests

```bash
npm run test:api
```

## QA Skills Demonstrated

- Manual test case design and execution
- Positive and negative testing
- UI test automation with Playwright and TypeScript
- Page Object Model (POM)
- API testing with Postman and Newman
- HTTP methods, status codes, and response validation
- Assertions and test result analysis
- Cross-browser testing
- Git version control and GitHub
- Continuous Integration with GitHub Actions
- QA documentation and test reporting

## Application Under Test

- UI application: [SauceDemo](https://www.saucedemo.com/)
- API under test: [Fake Store API](https://fakestoreapi.com/)

## CI/CD Pipeline

[View GitHub Actions](https://github.com/datoxamxadze14-stack/ecommerce-qa-automation/actions)

---

**Project Type:** QA Portfolio Project  
**Focus:** Manual QA, UI Automation, API Testing, and CI