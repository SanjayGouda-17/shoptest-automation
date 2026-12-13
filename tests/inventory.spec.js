const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const testData = require('../test-data/testData');

test.describe('Inventory Tests', () => {
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    // Log in before each inventory test
    await loginPage.goto();
    await loginPage.login(
      testData.users.validUser.username,
      testData.users.validUser.password
    );
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  // Scenario 3: Verify products are displayed
  test('should display all products with names and prices', async () => {
    // SauceDemo shows 6 products on the inventory page
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
    await expect(inventoryPage.productNames.first()).toBeVisible();
    await expect(inventoryPage.productPrices.first()).toBeVisible();

    const names = await inventoryPage.getProductNames();
    expect(names.length).toBe(6);
    for (const name of names) {
      expect(name.trim().length).toBeGreaterThan(0);
    }
  });

  // Scenario 4: Verify product sorting
  test('should sort products by price and name', async () => {
    // 1. Sort by Price: low to high
    await inventoryPage.sortBy('lohi');
    const lowToHighPrices = await inventoryPage.getProductPrices();
    const expectedLowToHigh = [...lowToHighPrices].sort((a, b) => a - b);
    expect(lowToHighPrices).toEqual(expectedLowToHigh);

    // 2. Sort by Price: high to low
    await inventoryPage.sortBy('hilo');
    const highToLowPrices = await inventoryPage.getProductPrices();
    const expectedHighToLow = [...highToLowPrices].sort((a, b) => b - a);
    expect(highToLowPrices).toEqual(expectedHighToLow);

    // 3. Sort by Name: Z to A
    await inventoryPage.sortBy('za');
    const namesZtoA = await inventoryPage.getProductNames();
    const expectedZtoA = [...namesZtoA].sort().reverse();
    expect(namesZtoA).toEqual(expectedZtoA);
  });
});
