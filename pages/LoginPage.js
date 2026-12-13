/**
 * Page Object for the SauceDemo Login page (https://www.saucedemo.com/).
 * Keeps login locators and actions in one reusable place.
 */
class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByTestId('error');
  }

  /**
   * Navigate to the login page using baseURL from playwright.config.js.
   */
  async goto() {
    await this.page.goto('/');
  }

  /**
   * Enter credentials and click the Login button.
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
