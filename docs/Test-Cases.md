# Manual Test Cases — SauceDemo E-commerce Application

## 1. Document Information

- **Project:** E-commerce QA Automation Framework
- **Application:** SauceDemo
- **Application URL:** https://www.saucedemo.com/
- **Prepared By:** QA Engineer
- **Test Types:** Functional, Negative, Regression, UI
- **Execution Type:** Manual Testing

## 2. Test Case Format

- **Test Case ID:** Unique identifier
- **Title:** What is being tested
- **Preconditions:** Requirements before execution
- **Test Data:** Input values
- **Steps:** Actions performed by the tester
- **Expected Result:** Correct application behavior
- **Priority:** High, Medium, or Low
- **Status:** Not Executed, Passed, Failed, or Blocked

---

## TC-001 — Login with Valid Credentials

**Priority:** High

**Preconditions:** Login page is accessible.

**Test Data:**
- Username: `standard_user`
- Password: `secret_sauce`

**Steps:**
1. Open https://www.saucedemo.com/.
2. Enter a valid username.
3. Enter a valid password.
4. Click Login.

**Expected Result:**
- The user is redirected to the inventory page.
- The Products heading is visible.
- The product list is displayed.

**Actual Result:** The user successfully logged in and reached the Products page.

**Status:** Passed

---

## TC-002 — Login with an Incorrect Password

**Priority:** High

**Preconditions:** Login page is accessible.

**Test Data:**
- Username: `standard_user`
- Password: `wrong_password`

**Steps:**
1. Open the login page.
2. Enter a valid username.
3. Enter an incorrect password.
4. Click Login.

**Expected Result:**
- Login is rejected.
- An appropriate error message is displayed.
- The user remains on the login page.

**Actual Result:** The application displayed `Epic sadface: Username and password do not match any user in this service`.

**Status:** Passed

---

## TC-003 — Login with Empty Fields

**Priority:** High

**Preconditions:** Login page is accessible.

**Steps:**
1. Open the login page.
2. Leave the username empty.
3. Leave the password empty.
4. Click Login.

**Expected Result:**
- Login is rejected.
- A validation message indicates that a username is required.

**Actual Result:** The application displayed `Epic sadface: Username is required`.

**Status:** Passed

---

## TC-004 — Add a Product to the Cart

**Priority:** High

**Preconditions:** User is logged in.

**Test Data:** Sauce Labs Backpack

**Steps:**
1. Open the inventory page.
2. Click Add to cart for Sauce Labs Backpack.
3. Observe the shopping cart badge.

**Expected Result:**
- The selected product is added to the cart.
- The cart badge displays 1.

**Actual Result:** The cart badge displayed 1 after the product was added.

**Status:** Passed

---

## TC-005 — Verify Cart Contents

**Priority:** High

**Preconditions:** User is logged in and a product has been added.

**Steps:**
1. Click the shopping cart icon.
2. Review the cart contents.

**Expected Result:**
- Sauce Labs Backpack appears in the cart.
- The product name and price are displayed correctly.

**Actual Result:** Sauce Labs Backpack and its price of $29.99 were visible in the cart.

**Status:** Passed

---

## TC-006 — Sort Products by Price: Low to High

**Priority:** Medium

**Preconditions:** User is logged in.

**Steps:**
1. Open the inventory page.
2. Select Price (low to high) from the sorting dropdown.
3. Review the displayed product prices.

**Expected Result:** Products are ordered from the lowest price to the highest price.

**Actual Result:** Products were displayed in ascending price order.

**Status:** Passed

---

## TC-007 — Checkout with a Missing First Name

**Priority:** High

**Preconditions:** User is logged in and has a product in the cart.

**Test Data:**
- First Name: Empty
- Last Name: Smith
- Zip/Postal Code: 10001

**Steps:**
1. Open the shopping cart.
2. Click Checkout.
3. Leave First Name empty.
4. Enter Smith in Last Name.
5. Enter 10001 in Zip/Postal Code.
6. Click Continue.

**Expected Result:**
- Checkout does not proceed.
- An error message indicates that First Name is required.

**Actual Result:** The application displayed `Error: First Name is required`.

**Status:** Passed

---

## TC-008 — Complete an Order Successfully

**Priority:** High

**Preconditions:** User is logged in and has a product in the cart.

**Test Data:**
- First Name: David
- Last Name: Smith
- Zip/Postal Code: 10001

**Steps:**
1. Open the shopping cart.
2. Click Checkout.
3. Enter valid customer information.
4. Click Continue.
5. Verify the order overview.
6. Click Finish.

**Expected Result:**
- The order overview displays the selected product.
- The order is completed.
- A confirmation message displays `Thank you for your order!`.

**Actual Result:** The order was successfully completed.

**Status:** Passed

---

## TC-009 — Verify Product Sorting: High to Low

**Priority:** Medium

**Preconditions:** User is logged in.

**Steps:**
1. Open the inventory page.
2. Select Price (high to low).
3. Review the product prices.

**Expected Result:** Products are ordered from the highest price to the lowest price.

**Actual Result:** Products were displayed in descending price order.

**Status:** Passed

---

## TC-010 — Remove a Product from the Cart

**Priority:** Medium

**Preconditions:** User is logged in and a product is in the cart.

**Test Data:** Sauce Labs Backpack

**Steps:**
1. Open the shopping cart.
2. Click Remove for the selected product.
3. Review the cart contents and badge.

**Expected Result:**
- The selected product is removed.
- The product is no longer displayed in the cart.
- The cart badge disappears when the cart is empty.

**Actual Result:** The product was removed, the cart became empty, and the cart badge disappeared.

**Status:** Passed

---

## 3. Manual Test Execution Summary

| Status | Count |
|---|---:|
| Passed | 10 |
| Failed | 0 |
| Blocked | 0 |
| Not Executed | 0 |
| **Total Test Cases** | **10** |

**Overall Result:** PASS

All 10 documented manual test cases were executed during the portfolio exercise and produced the expected results.

## 4. Notes

- These results reflect the manual checks performed during this portfolio exercise.
- Automated Playwright results are recorded separately in `Test-Execution-Report.md`.
- Passing these test cases does not guarantee that the application is defect-free.
- Any newly observed defect should be reproduced and documented before being reported as a confirmed bug.