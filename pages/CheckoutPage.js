/**
 * Page Object for the SauceDemo Checkout pages:
 * - Step One: Customer Information
 * - Step Two: Order Overview
 * - Complete: Order Confirmation
 */
class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageTitle = page.getByTestId('title');

    // Step One: Your Information
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.errorMessage = page.getByTestId('error');

    // Step Two: Overview
    this.summaryItems = page.getByTestId('inventory-item');
    this.summaryItemNames = page.getByTestId('inventory-item-name');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });

    // Checkout Complete
    this.completeHeader = page.getByTestId('complete-header');
    this.completeText = page.getByTestId('complete-text');
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }

  /**
   * Fill customer information fields on Checkout Step One.
   * @param {string} firstName
   * @param {string} lastName
   * @param {string} postalCode
   */
  async fillCustomerInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Click the Continue button on Checkout Step One.
   */
  async clickContinue() {
    await this.continueButton.click();
  }

  /**
   * Click the Finish button on Checkout Step Two.
   */
  async clickFinish() {
    await this.finishButton.click();
  }
}

module.exports = { CheckoutPage };
