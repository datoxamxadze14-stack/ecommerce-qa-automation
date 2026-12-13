# Bug Report Template — E-commerce QA Project

## 1. Bug Information

- **Bug ID:** BUG-XXX
- **Title:** [Short, clear description of the issue]
- **Reported By:** QA Engineer
- **Date Reported:** YYYY-MM-DD
- **Environment:** Browser, browser version, OS, device
- **Application:** SauceDemo
- **URL:** [Page where the issue occurred]

## 2. Classification

- **Severity:** Critical / Major / Minor / Trivial
- **Priority:** High / Medium / Low
- **Status:** New / Open / In Progress / Fixed / Retest / Closed / Reopened
- **Reproducibility:** Always / Sometimes / Rarely

## 3. Preconditions

Describe the state required before reproducing the issue.

Example:
- The user is logged in.
- At least one product is in the shopping cart.

## 4. Steps to Reproduce

1. [First action]
2. [Second action]
3. [Third action]
4. [Action that triggers the issue]

## 5. Expected Result

Describe what should happen according to the requirements.

## 6. Actual Result

Describe what actually happened.

## 7. Evidence

- **Screenshot:** [Attach screenshot or provide a file path]
- **Video:** [Attach recording if available]
- **Logs:** [Relevant console, network, or test logs]

## 8. Impact

Explain how the issue affects users or business functionality.

## 9. Additional Information

- **Related Test Case:** TC-XXX
- **Related Ticket:** [Jira or issue tracker URL]
- **Workaround:** [If available]
- **Notes:** [Any additional observations]

---

## Example Bug Report

### BUG-001 — Checkout accepts an empty first name

**Important:** This is a hypothetical example for learning purposes.
It must not be reported as a real defect unless it is reproduced.

- **Severity:** Major
- **Priority:** High
- **Environment:** Chromium, Windows
- **Preconditions:** User is logged in and has a product in the cart.

**Steps to Reproduce:**
1. Open the cart.
2. Click Checkout.
3. Leave First Name empty.
4. Fill in Last Name and Zip/Postal Code.
5. Click Continue.

**Expected Result:**
Checkout should reject the form and display a validation message.

**Actual Result:**
To be completed only if the issue is observed during testing.

**Evidence:**
To be attached after reproduction.

**Related Test Case:** TC-007
