
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { ProductsPage } from '../../pages/ProductsPage.js';
import { CartPage } from '../../pages/CartPage.js';

test.describe('ShopSure - Shopping Cart Tests', () => {

  let productsPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      'standard_user',
      'secret_sauce'
    );

    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);

  });

  test('should display empty cart initially', async () => {

    await cartPage.navigate();

    await expect(cartPage.cartItems).toHaveCount(0);

  });

  test('should add one product to cart', async () => {

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await cartPage.navigate();

    await expect(cartPage.cartItems).toHaveCount(1);

  });

  test('should add multiple products to cart', async () => {

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await productsPage.addProductToCart(
      'sauce-labs-bike-light'
    );

    await cartPage.navigate();

    await expect(cartPage.cartItems).toHaveCount(2);

  });

  test('should verify product names in cart', async () => {

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await productsPage.addProductToCart(
      'sauce-labs-bike-light'
    );

    await cartPage.navigate();

    const names = await cartPage.getCartItemNames();

    expect(names).toContain('Sauce Labs Backpack');
    expect(names).toContain('Sauce Labs Bike Light');

  });

  test('should remove product from cart', async () => {

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await cartPage.navigate();

    await cartPage.removeProduct(
      'sauce-labs-backpack'
    );

    await expect(cartPage.cartItems).toHaveCount(0);

  });

  test('should update cart badge after removing product', async ({ page }) => {

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await productsPage.addProductToCart(
      'sauce-labs-bike-light'
    );

    await expect(productsPage.cartBadge).toHaveText('2');

    await cartPage.navigate();

    await cartPage.removeProduct(
      'sauce-labs-backpack'
    );

    await expect(page.locator('.shopping_cart_badge'))
      .toHaveText('1');

  });

  test('should display quantity one for each product', async () => {

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await productsPage.addProductToCart(
      'sauce-labs-bike-light'
    );

    await cartPage.navigate();

    const quantities = await cartPage.getQuantities();

    expect(quantities).toEqual(['1', '1']);

  });

  test('should continue shopping from cart', async ({ page }) => {

    await cartPage.navigate();

    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory.html/);

  });

  test('should navigate to checkout', async ({ page }) => {

    await productsPage.addProductToCart(
      'sauce-labs-backpack'
    );

    await cartPage.navigate();

    await cartPage.proceedToCheckout();

    await expect(page).toHaveURL(/checkout-step-one.html/);

  });

});
