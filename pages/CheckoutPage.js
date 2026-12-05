
export class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Customer information
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');

    this.continueButton = page.getByRole('button', {
      name: 'Continue'
    });

    this.cancelButton = page.getByRole('button', {
      name: 'Cancel'
    });

    this.errorMessage = page.locator('[data-test="error"]');

    // Checkout overview
    this.summaryItems = page.locator('.cart_item');
    this.subtotal = page.locator('.summary_subtotal_label');
    this.tax = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');

    this.finishButton = page.getByRole('button', {
      name: 'Finish'
    });

    // Order confirmation
    this.completeHeader = page.locator('.complete-header');
    this.backHomeButton = page.getByRole('button', {
      name: 'Back Home'
    });
  }

  async fillCustomerInformation(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continueCheckout() {
    await this.continueButton.click();
  }

  async cancelCheckout() {
    await this.cancelButton.click();
  }

  async getSubtotal() {
    const text = await this.subtotal.textContent();
    return Number(text.replace('Item total: $', ''));
  }

  async getTax() {
    const text = await this.tax.textContent();
    return Number(text.replace('Tax: $', ''));
  }

  async getTotal() {
    const text = await this.total.textContent();
    return Number(text.replace('Total: $', ''));
  }

  async finishOrder() {
    await this.finishButton.click();
  }

  async backHome() {
    await this.backHomeButton.click();
  }
}
