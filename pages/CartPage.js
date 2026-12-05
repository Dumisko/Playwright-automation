
export class CartPage {
  constructor(page) {
    this.page = page;

    this.cartItems = page.locator('.cart_item');

    this.cartItemNames = page.locator(
      '.cart_item .inventory_item_name'
    );

    this.cartItemPrices = page.locator(
      '.cart_item .inventory_item_price'
    );

    this.cartQuantities = page.locator(
      '.cart_quantity'
    );

    this.continueShoppingButton = page.getByRole(
      'button',
      { name: 'Continue Shopping' }
    );

    this.checkoutButton = page.getByRole(
      'button',
      { name: 'Checkout' }
    );
  }

  async navigate() {
    await this.page.goto('/cart.html');
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async getCartItemNames() {
    return await this.cartItemNames.allTextContents();
  }

  async getCartItemPrices() {
    const prices = await this.cartItemPrices.allTextContents();

    return prices.map(price =>
      Number(price.replace('$', ''))
    );
  }

  async getQuantities() {
    return await this.cartQuantities.allTextContents();
  }

  async removeProduct(productId) {
    await this.page.locator(
      `[data-test="remove-${productId}"]`
    ).click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
