
export class ProductsPage {
  constructor(page) {
    this.page = page;

    this.productItems = page.locator('.inventory_item');

    this.productNames = page.locator('.inventory_item_name');

    this.productPrices = page.locator('.inventory_item_price');

    this.sortDropdown = page.locator(
      '[data-test="product-sort-container"]'
    );

    this.cartIcon = page.locator('.shopping_cart_link');

    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async getProductCount() {
    return await this.productItems.count();
  }

  async getProductNames() {
    return await this.productNames.allTextContents();
  }

  async getProductPrices() {
    const prices = await this.productPrices.allTextContents();

    return prices.map(price =>
      Number(price.replace('$', ''))
    );
  }

  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }

  async addProductToCart(productId) {
    await this.page.locator(
      `[data-test="add-to-cart-${productId}"]`
    ).click();
  }

  async removeProductFromCart(productId) {
    await this.page.locator(
      `[data-test="remove-${productId}"]`
    ).click();
  }

  async openCart() {
    await this.cartIcon.click();
  }

  async openProductDetails(productName) {
    await this.productNames
      .filter({ hasText: productName })
      .click();
  }
}
