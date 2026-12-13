/**
 * Page Object for the SauceDemo Products (Inventory) page.
 */
class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageTitle = page.getByTestId('title');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.inventoryItems = page.getByTestId('inventory-item');
    this.productNames = page.getByTestId('inventory-item-name');
    this.productPrices = page.getByTestId('inventory-item-price');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  /**
   * Add a product to the cart using its data-test suffix (e.g. "sauce-labs-backpack").
   * @param {string} productTestIdSuffix
   */
  async addProductToCart(productTestIdSuffix) {
    await this.page.getByTestId(`add-to-cart-${productTestIdSuffix}`).click();
  }

  /**
   * Return the Remove button locator for a specific product on the inventory page.
   * @param {string} productTestIdSuffix
   */
  getRemoveButton(productTestIdSuffix) {
    return this.page.getByTestId(`remove-${productTestIdSuffix}`);
  }

  /**
   * Select a sorting option from the product sort dropdown.
   * Options: "az", "za", "lohi", "hilo"
   * @param {string} optionValue
   */
  async sortBy(optionValue) {
    await this.sortDropdown.selectOption(optionValue);
  }

  /**
   * Get all displayed product names in their current order.
   * @returns {Promise<string[]>}
   */
  async getProductNames() {
    return await this.productNames.allTextContents();
  }

  /**
   * Get all displayed product prices as numbers (e.g. "$29.99" -> 29.99).
   * @returns {Promise<number[]>}
   */
  async getProductPrices() {
    const priceTexts = await this.productPrices.allTextContents();
    return priceTexts.map((price) => parseFloat(price.replace('$', '')));
  }

  /**
   * Click the shopping cart icon to open the Cart page.
   */
  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };
