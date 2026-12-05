
import { test as base, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';

export const test = base.extend({

  // Automatically authenticate the user
  authenticatedPage: async ({ page }, use) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await page.waitForURL('**/inventory.html');
    await expect(page.locator('.inventory_item').first()).toBeVisible();

    await use(page);
  },

  // Reusable ProductsPage
  productsPage: async ({ authenticatedPage }, use) => {

    const productsPage = new ProductsPage(authenticatedPage);

    await use(productsPage);
  },

  // Reusable CartPage
  cartPage: async ({ authenticatedPage }, use) => {

    const cartPage = new CartPage(authenticatedPage);

    await use(cartPage);
  }

});

export { expect };
