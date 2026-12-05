
import { test, expect } from '../../fixtures/testFixtures.js';

test.describe('ShopSure - Custom Fixture Demo', () => {

  test('should display product listing', async ({ productsPage }) => {

    await expect(productsPage.productItems).toHaveCount(6);

  });

  test('should display product names', async ({ productsPage }) => {

    await expect(productsPage.productNames).toHaveCount(6);
    await expect(
      productsPage.productNames.filter({ hasText: 'Sauce Labs Backpack' })
    ).toHaveCount(1);

  });

  test('should add product to cart', async ({ productsPage }) => {

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await expect(productsPage.cartBadge).toHaveText('1');

  });

  test('should open shopping cart', async ({ productsPage, cartPage }) => {
    

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await cartPage.navigate();

    await expect(cartPage.cartItems).toHaveCount(1);

  });

});
