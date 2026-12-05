
import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage.js';
import { ProductsPage } from '../../pages/ProductsPage.js';
import { CartPage } from '../../pages/CartPage.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';

import { TestDataGenerator } from '../../utils/testDataGenerator.js';

test.describe('ShopSure - Dynamic Checkout Tests', () => {

  test('should complete checkout using dynamically generated data', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    const customer = TestDataGenerator.generateCustomer();

    await loginPage.navigate();

    await loginPage.login(
      process.env.STANDARD_USER,
      process.env.STANDARD_PASSWORD
    );

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await cartPage.navigate();

    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInformation(
      customer.firstName,
      customer.lastName,
      customer.postalCode
    );

    await checkoutPage.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-two.html/);

    await checkoutPage.finishOrder();

    await expect(checkoutPage.completeHeader)
      .toHaveText('Thank you for your order!');

  });

});
