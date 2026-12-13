const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const testData = require('../test-data/testData');

test.describe('Shopping Cart Tests', () => {
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    // Log in before each cart test
    await loginPage.goto();
    await loginPage.login(
      testData.users.validUser.username,
      testData.users.validUser.password
    );
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  // Scenario 5: Add one product to cart
  test('should add one product to the cart', async () => {
    const { backpack } = testData.products;

    await inventoryPage.addProductToCart(backpack.testIdSuffix);

    // Verify cart badge shows "1" and button switches to "Remove"
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(inventoryPage.getRemoveButton(backpack.testIdSuffix)).toBeVisible();
  });

  // Scenario 6: Add multiple products to cart
  test('should add multiple products to the cart', async () => {
    const { backpack, bikeLight } = testData.products;

    await inventoryPage.addProductToCart(backpack.testIdSuffix);
    await inventoryPage.addProductToCart(bikeLight.testIdSuffix);

    // Verify cart badge reflects 2 added items
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  // Scenario 7: Remove a product from cart
  test('should remove a product from the cart', async () => {
    const { backpack, bikeLight } = testData.products;

    // Add two products and navigate to the cart page
    await inventoryPage.addProductToCart(backpack.testIdSuffix);
    await inventoryPage.addProductToCart(bikeLight.testIdSuffix);
    await inventoryPage.openCart();

    await expect(cartPage.cartItems).toHaveCount(2);

    // Remove one product from the cart
    await cartPage.removeProduct(backpack.testIdSuffix);

    // Verify only 1 item remains and it is the Bike Light
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(cartPage.cartItemNames).toHaveText([bikeLight.name]);
  });

  // Scenario 8: Verify cart contents and item count
  test('should verify cart contents and item count', async () => {
    const { backpack, boltTshirt } = testData.products;

    await inventoryPage.addProductToCart(backpack.testIdSuffix);
    await inventoryPage.addProductToCart(boltTshirt.testIdSuffix);
    await inventoryPage.openCart();

    // Verify page title, item count, product names, prices, and quantities
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await expect(cartPage.cartItemNames).toHaveText([
      backpack.name,
      boltTshirt.name,
    ]);
    await expect(cartPage.cartItemPrices).toHaveText([
      backpack.price,
      boltTshirt.price,
    ]);
    await expect(cartPage.cartItemQuantities).toHaveText(['1', '1']);
  });
});
