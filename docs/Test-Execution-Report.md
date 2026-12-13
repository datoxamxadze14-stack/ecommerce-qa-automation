# Test Execution Report — SauceDemo E-commerce Application

## 1. Document Information

- **Project:** E-commerce QA Automation Framework
- **Application:** SauceDemo
- **Application URL:** https://www.saucedemo.com/
- **Test Framework:** Playwright
- **Programming Language:** TypeScript
- **Browsers:** Chromium, Firefox, WebKit
- **Report Type:** Portfolio Test Execution Report

## 2. Automated Test Execution Summary

The automated test suite was executed against Chromium, Firefox, and WebKit.

| Metric | Result |
|---|---:|
| Automated test scenarios | 7 |
| Browser configurations | 3 |
| Total test executions | 21 |
| Passed | 21 |
| Failed | 0 |
| Blocked | 0 |

**Overall Automated Test Result: PASS**

These results reflect the documented automated test run. Results should be updated if a future execution produces different outcomes.

## 3. Automated Test Coverage

| Test Scenario | Expected Result | Status |
|---|---|---|
| Login with valid credentials | User reaches the products page | Passed |
| Login with an incorrect password | An appropriate error message is displayed | Passed |
| Add a product to the cart | The selected product is added successfully | Passed |
| Verify shopping cart contents | The selected product appears in the cart | Passed |
| Sort products by price, low to high | Products appear in ascending price order | Passed |
| Checkout with a missing first name | A validation error is displayed | Passed |
| Complete an order | An order confirmation message is displayed | Passed |

## 4. Browser Coverage

| Browser | Result |
|---|---|
| Chromium | Passed |
| Firefox | Passed |
| WebKit | Passed |

The automated test suite was configured to execute across all three browser engines.

## 5. Manual Testing Execution Summary

Manual test cases and their execution results are documented separately in `Test-Cases.md`.

All 10 manual test cases were executed against the SauceDemo application.

| Metric | Result |
|---|---:|
| Total manual test cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Blocked | 0 |
| Not Executed | 0 |

**Manual Testing Result: PASS**

The manual test cases cover login validation, product selection, shopping cart functionality, product sorting, checkout validation, and successful order completion.

Detailed test steps, test data, expected results, actual results, and individual execution statuses are available in `Test-Cases.md`.

Manual and automated test results are tracked separately.

## 6. API Test Execution Summary

API testing was performed using Postman and Newman against the Fake Store API.

| Metric | Result |
|---|---:|
| API requests executed | 3 |
| Assertions passed | 10 |
| Assertions failed | 0 |

**Overall API Test Result: PASS**

### API Test Coverage

| API Scenario | Expected Result | Status |
|---|---|---|
| Get All Products | Successful response and valid product data | Passed |
| Get Single Product | Successful response and expected product details | Passed |
| Create Product | Successful response with the expected response data | Passed |

The API collection and detailed API test results are available in `E-commerce API Testing.postman_collection.json` and `API-Test-Report.md`.

**Note:** The Fake Store API is a demonstration service. A successful create-product response does not guarantee that the new product is permanently stored.

## 7. Continuous Integration

GitHub Actions automatically runs the UI and API test suites when changes are pushed or pull requests are opened for the configured branches.

The workflow includes:

- Checking out the repository.
- Installing Node.js dependencies.
- Installing Playwright browsers.
- Running Playwright UI tests.
- Running Newman API tests.
- Uploading the Playwright HTML report as a workflow artifact.

The latest documented workflow completed successfully, confirming that the configured automated checks passed for that run.

## 8. Defects and Risks

- No automated test failures were reported in the documented successful run.
- No confirmed application defects are claimed in this report unless they have been reproduced and documented.
- Passing test cases do not guarantee that the application is defect-free.
- External application availability or changes may affect test results.
- The Fake Store API may simulate data creation rather than permanently storing new products.
- Additional exploratory testing and expanded negative test scenarios may reveal further issues.

## 9. Conclusion

The E-commerce QA Automation Framework demonstrates a combination of manual testing, UI automation, API testing, and continuous integration.

The documented results include:

- **Manual Testing:** 10 passed, 0 failed.
- **UI Automation:** 21 passed executions across Chromium, Firefox, and WebKit.
- **API Testing:** 3 requests and 10 passed assertions.
- **Continuous Integration:** The latest documented GitHub Actions run completed successfully.

The project demonstrates practical skills in test case design, functional and negative testing, Playwright automation with TypeScript, API validation with Postman and Newman, Git version control, and automated execution through GitHub Actions.

Further regression coverage, exploratory testing, and ongoing maintenance are recommended as the project evolves.

**Report Status:** Portfolio Test Execution Report  
**Release Decision:** Not applicable. This is a learning and portfolio project, not an official production release assessment.