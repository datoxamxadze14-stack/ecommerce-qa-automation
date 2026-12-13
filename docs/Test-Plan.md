# Test Plan — SauceDemo E-commerce Application

## 1. Document Information

- **Project:** E-commerce QA Automation Framework
- **Application:** SauceDemo
- **Application URL:** https://www.saucedemo.com/
- **Document Type:** Test Plan
- **Prepared By:** QA Engineer
- **Testing Types:** Manual Testing, UI Testing, Functional Testing, Regression Testing
- **Automation Tool:** Playwright with TypeScript
- **Browsers:** Chromium, Firefox, WebKit

## 2. Objective

The objective of this test plan is to verify the core e-commerce
workflows and ensure that users can log in, browse products, sort
products, manage the shopping cart, and complete checkout.

The plan covers both positive and negative scenarios.

## 3. Scope of Testing

### In Scope

- Login with valid credentials
- Login with invalid credentials
- Product listing visibility
- Adding products to the shopping cart
- Shopping cart content verification
- Sorting products by price
- Checkout form validation
- Successful order completion
- Cross-browser UI testing

### Out of Scope

- Real payment processing
- Production database validation
- Performance and load testing
- Security penetration testing
- Email and SMS notifications

## 4. Test Approach

Testing will combine manual verification and automated UI tests.

Manual testing will be used to explore user workflows, validate
expected behavior, and identify usability issues.

Automated regression tests will be implemented using Playwright
and TypeScript to verify repeatable user journeys.

The automated suite will run against Chromium, Firefox, and WebKit.

## 5. Test Environment

- **Operating System:** Windows
- **Runtime:** Node.js
- **Test Framework:** Playwright Test
- **Programming Language:** TypeScript
- **IDE:** Visual Studio Code
- **Version Control:** Git and GitHub
- **CI/CD:** GitHub Actions
- **Target Application:** SauceDemo

## 6. Entry Criteria

- The application is accessible.
- The test environment is available.
- Valid test credentials are available.
- Required dependencies are installed.
- Test cases and expected results are documented.

## 7. Exit Criteria

- All planned test cases have an execution status.
- Critical defects are documented and communicated.
- Failed tests are investigated.
- Test results are summarized.
- Remaining risks are communicated before release decisions.

## 8. Test Data

| Scenario | Username | Password | Expected Result |
|---|---|---|---|
| Valid login | standard_user | secret_sauce | Login succeeds |
| Invalid password | standard_user | wrong_password | Error is displayed |
| Missing first name | standard_user | secret_sauce | Checkout validation error |

These credentials are demo credentials intended for the public
SauceDemo practice application.

## 9. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Application downtime | Retry after checking availability |
| Browser-specific behavior | Execute tests across supported browsers |
| Flaky automated tests | Use reliable locators and assertions |
| Test data changes | Verify test data before execution |
| External application changes | Review failures before changing test code |

## 10. Deliverables

- Test Plan
- Manual Test Cases
- Bug Report Template
- Test Execution Report
- Playwright automated tests
- GitHub Actions workflow
- README project documentation

## 11. Test Execution and Reporting

Test execution results will be recorded as Passed, Failed, Blocked,
or Not Executed.

Defects will include a clear title, environment, reproduction steps,
actual result, expected result, severity, and supporting evidence.

The final report will summarize coverage, results, open defects,
and known risks.

## 12. Approval

This document defines the planned testing scope and approach for
this portfolio project. It does not represent an official release
approval for the SauceDemo application.
