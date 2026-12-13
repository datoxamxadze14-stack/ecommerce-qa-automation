import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('user can log in successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
  await expect(
    page.getByText('Products', { exact: true })
  ).toBeVisible();
});

test('user sees an error with an incorrect password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong_password');

  await expect(loginPage.errorMessage).toContainText(
    'Username and password do not match any user in this service'
  );
});

test('user can add a product to the cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await productsPage.addFirstProductToCart();

  await expect(productsPage.cartBadge).toHaveText('1');
});

test('cart shows the product added by the user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await productsPage.addFirstProductToCart();
  await productsPage.openCart();

  await expect(page).toHaveURL(/cart/);
  await expect(
    page.getByText('Sauce Labs Backpack', { exact: true })
  ).toBeVisible();
});

test('user can sort products by price from low to high', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.sortByPriceLowToHigh();

  const prices = await productsPage.getProductPrices();
  const sortedPrices = [...prices].sort((a, b) => a - b);

  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual(sortedPrices);
});

test('checkout requires a first name', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await productsPage.addFirstProductToCart();
  await productsPage.openCart();
  await checkoutPage.startCheckout();

  await checkoutPage.fillCustomerInformation('', 'Smith', '10001');
  await checkoutPage.continueToOverview();

  await expect(checkoutPage.errorMessage).toContainText(
    'First Name is required'
  );
});

test('user can complete an order successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await productsPage.addFirstProductToCart();
  await productsPage.openCart();
  await checkoutPage.startCheckout();

  await checkoutPage.fillCustomerInformation(
    'David',
    'Smith',
    '10001'
  );

  await checkoutPage.continueToOverview();

  // Check that checkout advanced, or report the validation message.
  const errorMessage = checkoutPage.errorMessage;

  await expect(async () => {
    const currentUrl = page.url();
    const errorVisible = await errorMessage.isVisible().catch(() => false);

    expect(
      currentUrl.includes('checkout-step-two.html') || errorVisible,
      `Checkout did not advance. Current URL: ${currentUrl}`
    ).toBeTruthy();
  }).toPass();

  await expect(page).toHaveURL(/checkout-step-two/);
  await expect(
    page.getByText('Sauce Labs Backpack', { exact: true })
  ).toBeVisible();

  await checkoutPage.finishOrder();

  await expect(page).toHaveURL(/checkout-complete/);
  await expect(checkoutPage.confirmationMessage).toBeVisible();
});
