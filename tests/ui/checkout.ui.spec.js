
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { ProductsPage } from '../../pages/ProductsPage.js';
import { CartPage } from '../../pages/CartPage.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';

test.describe('ShopSure - Checkout Tests', () => {

  let productsPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await cartPage.navigate();

    await cartPage.proceedToCheckout();

  });

  test('should validate first name field', async () => {

    await checkoutPage.fillCustomerInformation(
      '',
      'Shasmal',
      '712101'
    );

    await checkoutPage.continueCheckout();

    await expect(checkoutPage.errorMessage)
      .toContainText('First Name is required');

  });

  test('should validate last name field', async () => {

    await checkoutPage.fillCustomerInformation(
      'Saikat',
      '',
      '712101'
    );

    await checkoutPage.continueCheckout();

    await expect(checkoutPage.errorMessage)
      .toContainText('Last Name is required');

  });

  test('should validate postal code field', async () => {

    await checkoutPage.fillCustomerInformation(
      'Saikat',
      'Shasmal',
      ''
    );

    await checkoutPage.continueCheckout();

    await expect(checkoutPage.errorMessage)
      .toContainText('Postal Code is required');

  });

  test('should proceed with valid customer information', async ({ page }) => {

    await checkoutPage.fillCustomerInformation(
      'Saikat',
      'Shasmal',
      '712101'
    );

    await checkoutPage.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-two.html/);

  });

  test('should cancel checkout', async ({ page }) => {

    await checkoutPage.cancelCheckout();

    await expect(page).toHaveURL(/cart.html/);

  });

  test('should display order summary', async ({ page }) => {

    await checkoutPage.fillCustomerInformation(
      'Saikat',
      'Shasmal',
      '712101'
    );

    await checkoutPage.continueCheckout();

    await expect(checkoutPage.summaryItems).toHaveCount(1);

    await expect(
      page.getByText('Sauce Labs Backpack')
    ).toBeVisible();

  });

  test('should calculate item subtotal correctly', async () => {

    await checkoutPage.fillCustomerInformation(
      'Saikat',
      'Shasmal',
      '712101'
    );

    await checkoutPage.continueCheckout();

    const subtotal = await checkoutPage.getSubtotal();

    expect(subtotal).toBe(29.99);

  });

  test('should calculate total including tax correctly', async () => {

    await checkoutPage.fillCustomerInformation(
      'Saikat',
      'Shasmal',
      '712101'
    );

    await checkoutPage.continueCheckout();

    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();

    expect(
      Math.round((subtotal + tax) * 100) / 100
    ).toBe(total);

  });

  test('should complete order successfully', async ({ page }) => {

    await checkoutPage.fillCustomerInformation(
      'Saikat',
      'Shasmal',
      '712101'
    );

    await checkoutPage.continueCheckout();

    await checkoutPage.finishOrder();

    await expect(page).toHaveURL(/checkout-complete.html/);

    await expect(checkoutPage.completeHeader)
      .toHaveText('Thank you for your order!');

  });

});
