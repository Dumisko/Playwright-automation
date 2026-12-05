
import { defineConfig, devices } from '@playwright/test';
import os from 'node:os';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

  testDir: './tests',

  fullyParallel: true,

  forbidOnly: Boolean(process.env.CI),

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,


reporter: [
  ['list'],
  ['html', { open: 'never' }],

[
  'allure-playwright',
  {
    resultsDir: 'allure-results',
    detail: true,
    suiteTitle: true,

    environmentInfo: {
      project: 'ShopSure',
      framework: 'Playwright',
      language: 'JavaScript',
      environment: process.env.TEST_ENV || 'QA',
      application_url: process.env.BASE_URL || 'Not configured',
      api_url: process.env.API_BASE_URL || 'Not configured',

      browser_coverage: 'Chromium, Firefox, WebKit',

      os_platform: os.platform(),
      os_release: os.release(),
      os_version: os.version(),
      node_version: process.version
    }
  }
]

],


  timeout: 30000,

  expect: {
    timeout: 5000
  },

  // Global browser configuration
  use: {
    headless: process.env.HEADLESS !== 'false',

    // Capture artifacts for failed tests
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  projects: [

    // 1. Chromium UI Tests
    {
      name: 'ui-chromium',

      testMatch: '**/*.ui.spec.js',

      use: {
        ...devices['Desktop Chrome'],
        browserName: 'chromium',
        baseURL: process.env.BASE_URL
      }
    },

    // 2. Firefox UI Tests
    // {
    //   name: 'ui-firefox',

    //   testMatch: '**/*.ui.spec.js',

    //   use: {
    //     browserName: 'firefox',
    //     baseURL: process.env.BASE_URL,
    //     viewport: {
    //       width: 1366,
    //       height: 768
    //     }
    //   }
    // },

    // // 3. WebKit UI Tests
    // {
    //   name: 'ui-webkit',

    //   testMatch: '**/*.ui.spec.js',

    //   use: {
    //     browserName: 'webkit',
    //     baseURL: process.env.BASE_URL,
    //     viewport: {
    //       width: 1366,
    //       height: 768
    //     }
    //   }
    // },

    // 4. API Tests
    {
      name: 'api',

      testMatch: '**/*.api.spec.js',

      use: {
        baseURL: process.env.API_BASE_URL
      }
    }

  ]

});
