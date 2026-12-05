
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const users = require('../../test-data/users.json');

test.describe('ShopSure - Authentication Tests', () => {

  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  // Test 1: Valid login using environment variables
  test('@smoke should login successfully with valid credentials', async ({ page }) => {

    const username = process.env.STANDARD_USER;
    const password = process.env.STANDARD_PASSWORD;

    expect(username, 'STANDARD_USER must be configured').toBeTruthy();
    expect(password, 'STANDARD_PASSWORD must be configured').toBeTruthy();

    await loginPage.login(username, password);

    await expect(page).toHaveURL(/inventory.html/);

    await expect(
      page.getByText('Products', { exact: true })
    ).toBeVisible();

  });

  // Test 2: Invalid login using JSON test data
  for (const user of users.invalidUsers) {

    test(`should reject invalid credentials for ${user.username}`, async () => {

      await loginPage.login(
        user.username,
        user.password
      );

      await expect(loginPage.errorMessage).toBeVisible();

      await expect(loginPage.errorMessage)
        .toContainText('Username and password do not match');

    });

  }

  // Test 3: Empty username and password
  test('should validate empty username and password', async () => {

    await loginPage.login('', '');

    await expect(loginPage.errorMessage)
      .toContainText('Username is required');

  });

  // Test 4: Locked out user using JSON test data
  test('should prevent locked out user from logging in', async () => {

    await loginPage.login(
      users.lockedOutUser.username,
      users.lockedOutUser.password
    );

    await expect(loginPage.errorMessage)
      .toContainText('Sorry, this user has been locked out');

  });

});
