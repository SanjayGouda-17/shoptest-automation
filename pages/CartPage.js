/**
 * Page Object for the SauceDemo Shopping Cart page.
 */
class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageTitle = page.getByTestId('title');
    this.cartItems = page.getByTestId('inventory-item');
    this.cartItemNames = page.getByTestId('inventory-item-name');
    this.cartItemPrices = page.getByTestId('inventory-item-price');
    this.cartItemQuantities = page.getByTestId('item-quantity');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  /**
   * Remove a product from the cart using its data-test suffix.
   * @param {string} productTestIdSuffix
   */
  async removeProduct(productTestIdSuffix) {
    await this.page.getByTestId(`remove-${productTestIdSuffix}`).click();
  }

  /**
   * Get the names of all items currently in the cart.
   * @returns {Promise<string[]>}
   */
  async getCartItemNames() {
    return await this.cartItemNames.allTextContents();
  }

  /**
   * Click the Checkout button to proceed to Checkout Step One.
   */
  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
