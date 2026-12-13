const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const testData = require('../test-data/testData');

test.describe('Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // Scenario 1: Successful login
  test('should login successfully with valid credentials', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    // Log in using the standard demo user
    await loginPage.login(
      testData.users.validUser.username,
      testData.users.validUser.password
    );

    // Verify redirect to the inventory page and "Products" heading
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  // Scenario 2: Invalid login
  test('should display an error message for invalid credentials', async ({ page }) => {
    // Attempt login with invalid credentials
    await loginPage.login(
      testData.users.invalidUser.username,
      testData.users.invalidUser.password
    );

    // Verify the error banner appears with the expected message and user stays on login page
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(
      testData.messages.invalidLoginError
    );
    await expect(page).toHaveURL('/');
  });
});
