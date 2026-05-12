// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',

  fullyParallel: true,

  timeout: 30 * 1000,

  expect: {
    timeout: 5 * 1000,
  },

  retries: 1,
  workers: 2,

  reporter: [['html', { open: 'never' }]],

  use: {
    baseURL: 'https://www.wonga.co.za/',

    headless: false,

    trace: 'on',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});