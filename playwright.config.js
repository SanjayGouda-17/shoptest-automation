// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Playwright configuration for ShopTest automation framework.
 * Docs: https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  // Folder where test files are located
  testDir: './tests',

  // Run tests in files in parallel for faster execution
  fullyParallel: true,

  // Fail the build on CI if test.only is accidentally left in source code
  forbidOnly: !!process.env.CI,

  // Retry failed tests once on CI, no retries locally so failures are visible immediately
  retries: process.env.CI ? 2 : 0,

  // Reporters: show progress in terminal and generate an HTML report
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  // Shared settings for all tests
  use: {
    // Base URL allows using relative paths like page.goto('/')
    baseURL: 'https://www.saucedemo.com',

    // SauceDemo uses "data-test" instead of "data-testid" for test IDs
    testIdAttribute: 'data-test',

    // Capture screenshot and trace only when a test fails
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },

  // Run in Chromium by default. Firefox and WebKit are included as optional projects.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // Uncomment below to run tests in Firefox or WebKit as well:
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});
