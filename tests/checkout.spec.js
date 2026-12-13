const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const testData = require('../test-data/testData');

test.describe('Checkout Tests', () => {
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Log in, add one product, and open the cart before each checkout test
    await loginPage.goto();
    await loginPage.login(
      testData.users.validUser.username,
      testData.users.validUser.password
    );
    await inventoryPage.addProductToCart(testData.products.backpack.testIdSuffix);
    await inventoryPage.openCart();
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
  });

  // Scenario 9: Continue to checkout
  test('should navigate to checkout information page from cart', async ({ page }) => {
    await cartPage.proceedToCheckout();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.pageTitle).toHaveText('Checkout: Your Information');
  });

  // Scenario 10: Validate checkout form when required fields are missing
  test('should show validation errors when required checkout fields are missing', async () => {
    await cartPage.proceedToCheckout();

    // 1. Submit with all fields empty
    await checkoutPage.clickContinue();
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toHaveText(
      testData.messages.firstNameRequiredError
    );

    // 2. Fill only First Name and submit
    await checkoutPage.firstNameInput.fill(testData.checkoutInfo.firstName);
    await checkoutPage.clickContinue();
    await expect(checkoutPage.errorMessage).toHaveText(
      testData.messages.lastNameRequiredError
    );

    // 3. Fill Last Name as well, leaving Postal Code empty
    await checkoutPage.lastNameInput.fill(testData.checkoutInfo.lastName);
    await checkoutPage.clickContinue();
    await expect(checkoutPage.errorMessage).toHaveText(
      testData.messages.postalCodeRequiredError
    );
  });

  // Scenario 11: Complete checkout using dummy customer information
  test('should complete checkout using dummy customer information', async ({ page }) => {
    await cartPage.proceedToCheckout();

    // Fill dummy customer information and proceed to overview
    await checkoutPage.fillCustomerInfo(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );
    await checkoutPage.clickContinue();

    // Verify Checkout Overview page and item details
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview');
    await expect(checkoutPage.summaryItemNames).toHaveText([
      testData.products.backpack.name,
    ]);
    await expect(checkoutPage.totalLabel).toBeVisible();

    // Finish the order
    await checkoutPage.clickFinish();
    await expect(page).toHaveURL(/checkout-complete\.html/);
  });

  // Scenario 12: Verify the order confirmation message
  test('should display the order confirmation message after completing checkout', async () => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo(
      testData.checkoutInfo.firstName,
      testData.checkoutInfo.lastName,
      testData.checkoutInfo.postalCode
    );
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();

    // Verify order confirmation page title, header, dispatch text, and Back Home button
    await expect(checkoutPage.pageTitle).toHaveText('Checkout: Complete!');
    await expect(checkoutPage.completeHeader).toHaveText(
      testData.messages.orderConfirmationHeader
    );
    await expect(checkoutPage.completeText).toHaveText(
      testData.messages.orderConfirmationText
    );
    await expect(checkoutPage.backHomeButton).toBeVisible();
  });
});
