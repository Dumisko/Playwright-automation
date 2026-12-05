
import { test, expect } from '../../fixtures/testFixtures.js';

test.describe('ShopSure - Custom Fixture Demo', () => {

  test('should display product listing', async ({ productsPage }) => {

    const count = await productsPage.getProductCount();

    expect(count).toBe(6);

  });

  test('should display product names', async ({ productsPage }) => {

    const names = await productsPage.getProductNames();

    expect(names).toContain('Sauce Labs Backpack');

  });

  test('should add product to cart', async ({ productsPage }) => {

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await expect(productsPage.cartBadge).toHaveText('1');

  });

  test('should open shopping cart', async ({ productsPage, cartPage, authenticatedPage }) => {
    

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await cartPage.navigate();

    await expect(cartPage.cartItems).toHaveCount(1);

  });

});
