# ShopTest – E-commerce QA Automation Framework

**Live Playwright HTML Test Report:** https://sanjaygouda-17.github.io/shoptest-automation/

## 1. Project Objective

**ShopTest** is a beginner-friendly, intermediate-level end-to-end (E2E) QA automation framework built with **Playwright Test** and **JavaScript (CommonJS)**.  
It tests the core shopping workflows of the public demo e-commerce application **[SauceDemo](https://www.saucedemo.com/)** using the **Page Object Model (POM)** design pattern.

---

## 2. Technologies Used

- **Node.js** & **npm**
- **JavaScript (CommonJS)**
- **Playwright Test (`@playwright/test`)**
- **Page Object Model (POM)**
- **Playwright HTML Reporter** (with automatic failure screenshots and traces)

---

## 3. Folder Structure

```text
shoptest-automation/
├── pages/
│   ├── LoginPage.js        # Locators & actions for the Login page
│   ├── InventoryPage.js    # Locators & actions for the Products page
│   ├── CartPage.js         # Locators & actions for the Shopping Cart page
│   └── CheckoutPage.js     # Locators & actions for Checkout (Step 1, Step 2, Complete)
├── tests/
│   ├── login.spec.js       # Scenarios 1–2: Valid & invalid login
│   ├── inventory.spec.js   # Scenarios 3–4: Product display & sorting
│   ├── cart.spec.js        # Scenarios 5–8: Add, remove, & verify cart items
│   └── checkout.spec.js    # Scenarios 9–12: Checkout flow, validation, & order confirmation
├── test-data/
│   └── testData.js         # Centralized demo credentials, products, customer info, & messages
├── playwright.config.js    # Playwright settings (baseURL, Chromium default, HTML report, traces)
├── package.json            # Dependencies and helper npm scripts
└── README.md               # Project documentation
```

---

## 4. How to Install Dependencies

1. Open a terminal inside the `shoptest-automation` folder:
   ```bash
   cd shoptest-automation
   ```
2. Install Node.js dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers (if not already installed on your machine):
   ```bash
   npx playwright install chromium
   ```

---

## 5. How to Run Tests

### Run all tests (headless Chromium by default)
```bash
npx playwright test
```
Or using the npm script:
```bash
npm test
```

### Run an individual test file
```bash
npx playwright test tests/login.spec.js
```

### Run a single test case by name
```bash
npx playwright test -g "should login successfully with valid credentials"
```

### Run tests in headed mode (watch the browser UI)
```bash
npx playwright test --headed
```
Or using the npm script:
```bash
npm run test:headed
```

### Optional: Run on Firefox or WebKit
By default, `playwright.config.js` runs tests in **Chromium**.  
To run in Firefox or WebKit, uncomment the `firefox` or `webkit` entries under `projects` in `playwright.config.js`, ensure those browsers are installed (`npx playwright install`), and run:
```bash
npx playwright test --project=firefox
npx playwright test --project=webkit
```

---

## 6. How to Open the HTML Report

After running tests, Playwright generates an HTML report inside `playwright-report/`.  
To open it in your browser:
```bash
npx playwright show-report
```
Or:
```bash
npm run report
```
If any test fails, screenshots (`only-on-failure`) and traces (`retain-on-failure`) are attached automatically inside the report and saved under `test-results/`.

---

## 7. Explanation of Each Test Scenario

### Login Tests (`tests/login.spec.js`)
1. **Successful login**: Logs in with `standard_user` / `secret_sauce` and verifies the URL changes to `/inventory.html` and the `Products` heading is visible.
2. **Invalid login**: Attempts login with invalid credentials and verifies the error banner (`Epic sadface: Username and password do not match any user in this service`) is displayed while remaining on the login page.

### Inventory Tests (`tests/inventory.spec.js`)
3. **Verify products are displayed**: Logs in and verifies that all 6 SauceDemo products are displayed with visible, non-empty names and prices.
4. **Verify product sorting**: Tests sorting by **Price (low to high)**, **Price (high to low)**, and **Name (Z to A)**, confirming that the displayed product prices and names match the expected sorted order.

### Shopping Cart Tests (`tests/cart.spec.js`)
5. **Add one product to cart**: Adds `Sauce Labs Backpack` and verifies the cart badge shows `1` and the product button changes to `Remove`.
6. **Add multiple products to cart**: Adds `Sauce Labs Backpack` and `Sauce Labs Bike Light` and verifies the cart badge updates to `2`.
7. **Remove a product from cart**: Adds two products, opens the cart page, removes `Sauce Labs Backpack`, and verifies only `Sauce Labs Bike Light` remains with a cart count of `1`.
8. **Verify cart contents and item count**: Adds two products, opens the cart page, and verifies the `Your Cart` heading, item count (`2`), product names, prices, and quantities (`1` each).

### Checkout Tests (`tests/checkout.spec.js`)
9. **Continue to checkout**: Adds a product, opens the cart, clicks **Checkout**, and verifies navigation to the `Checkout: Your Information` page.
10. **Validate checkout form when required fields are missing**: Submits the checkout form with missing First Name, Last Name, and Postal Code step-by-step and verifies each required-field error message appears.
11. **Complete checkout using dummy customer information**: Fills dummy customer details (`John`, `Doe`, `12345`), continues to `Checkout: Overview`, verifies the product summary and total, and clicks **Finish**.
12. **Verify the order confirmation message**: Completes the checkout flow and verifies the `Checkout: Complete!` title, `Thank you for your order!` header, dispatch confirmation message, and `Back Home` button.
