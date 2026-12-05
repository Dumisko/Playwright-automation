
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { ProductsPage } from '../../pages/ProductsPage.js';

test.describe('ShopSure - Product Management', () => {

  let productsPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    await expect(page).toHaveURL(/inventory.html/);

    productsPage = new ProductsPage(page);
    await expect(productsPage.productItems.first()).toBeVisible();
  });

  test('should display all available products', async () => {

    await expect(productsPage.productItems).toHaveCount(6);
  });

  test('should display product names', async () => {

    await expect(productsPage.productNames).toHaveCount(6);
    await expect(
      productsPage.productNames.filter({ hasText: 'Sauce Labs Backpack' })
    ).toHaveCount(1);
  });

  test('should sort products by price low to high', async () => {

    await productsPage.sortProducts('lohi');

    const prices = await productsPage.getProductPrices();

    const sortedPrices = [...prices].sort(
      (a, b) => a - b
    );

    expect(prices).toEqual(sortedPrices);
  });

  test('should sort products by price high to low', async () => {

    await productsPage.sortProducts('hilo');

    const prices = await productsPage.getProductPrices();

    const sortedPrices = [...prices].sort(
      (a, b) => b - a
    );

    expect(prices).toEqual(sortedPrices);
  });

  test('should add product to cart', async () => {

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await expect(
      productsPage.cartBadge
    ).toHaveText('1');
  });

  test('should remove product from cart', async () => {

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await productsPage.removeProductFromCart(
      'sauce-labs-backpack'
    );

    await expect(
      productsPage.cartBadge
    ).toHaveCount(0);
  });

  test('should open product details', async ({ page }) => {

    await productsPage.openProductDetails(
      'Sauce Labs Backpack'
    );

    await expect(page).toHaveURL(/inventory-item/);

    await expect(
      page.locator('.inventory_details_name')
    ).toHaveText('Sauce Labs Backpack');
  });

});
