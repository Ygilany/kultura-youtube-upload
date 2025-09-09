// playwright.config.js
// Basic Playwright config for the project

/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  use: {
    headless: false, // Set to true to run in headless mode
    viewport: { width: 1280, height: 800 },
    ignoreHTTPSErrors: true,
  },
};

module.exports = config;
