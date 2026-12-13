# API Test Report — E-commerce API Testing

## 1. Project Overview

**Project:** E-commerce QA Automation Framework  
**API:** Fake Store API  
**Base URL:** https://fakestoreapi.com  
**Tool:** Postman  
**Testing Type:** API Functional Testing

## 2. Test Objectives

- Verify API response status codes.
- Validate product response data.
- Check required product fields.
- Verify product creation response.

## 3. Test Cases and Results

| Test Case | Description | Result |
|---|---|---|
| API-001 | Get all products and verify status code 200 | PASS |
| API-002 | Verify response contains a non-empty array of products | PASS |
| API-003 | Verify every product has a title and price | PASS |
| API-004 | Get a single product and verify status code | PASS |
| API-005 | Verify product ID is 1 | PASS |
| API-006 | Verify product title and price fields | PASS |
| API-007 | Create a product and verify response status | PASS |
| API-008 | Verify created product title | PASS |
| API-009 | Verify created product price | PASS |
| API-010 | Verify created product has an ID | PASS |

## 4. Test Summary

- **Requests tested:** 3
- **Automated assertions:** 10
- **Passed:** 10
- **Failed:** 0
- **Overall result:** PASS

## 5. Observations

- The Get All Products request returned a list of products.
- The Get Single Product request returned product data for ID 1.
- The Create Product request returned a product object with an ID and the expected fields.
- The API returned the expected data during this test session.

## 6. Limitations

- Testing was performed against the public Fake Store API.
- Product creation behavior may be simulated by the API and does not necessarily persist data.
- Results describe this test session and do not guarantee that the API is always available or defect-free.

## 7. Conclusion

All configured Postman tests passed during this test session. The tested endpoints returned the expected response structures and product fields.