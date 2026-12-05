
import { test, expect } from '@playwright/test';

test.describe('ShopSure - Network Interception Tests', () => {

  test.beforeEach(async ({ page }) => {
    // Open the application before testing network requests
    await page.goto('/');
  });

  // TEST 1: Mock successful API response
  test('should return mocked products successfully', async ({ page }) => {

    await page.route('**/api/products', async (route) => {

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          products: [
            {
              id: 1,
              title: 'Mocked Laptop',
              price: 999
            },
            {
              id: 2,
              title: 'Mocked Mobile',
              price: 599
            }
          ]
        })
      });

    });

    const response = await page.evaluate(async () => {
      const res = await fetch('/api/products');
      return {
        status: res.status,
        data: await res.json()
      };
    });

    expect(response.status).toBe(200);
    expect(response.data.products).toHaveLength(2);
    expect(response.data.products[0].title)
      .toBe('Mocked Laptop');

  });


  // TEST 2: Mock HTTP 500 server error
  test('should handle internal server error', async ({ page }) => {

    await page.route('**/api/products', async (route) => {

      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({
          message: 'Internal Server Error'
        })
      });

    });

    const response = await page.evaluate(async () => {
      const res = await fetch('/api/products');
      return {
        status: res.status,
        data: await res.json()
      };
    });

    expect(response.status).toBe(500);
    expect(response.data.message)
      .toBe('Internal Server Error');

  });


  // TEST 3: Mock unauthorized response
  test('should handle unauthorized API response', async ({ page }) => {

    await page.route('**/api/products', async (route) => {

      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({
          message: 'Unauthorized access'
        })
      });

    });

    const response = await page.evaluate(async () => {
      const res = await fetch('/api/products');
      return {
        status: res.status,
        data: await res.json()
      };
    });

    expect(response.status).toBe(401);
    expect(response.data.message)
      .toBe('Unauthorized access');

  });


  // TEST 4: Simulate slow network response
  test('should handle delayed API response', async ({ page }) => {

    await page.route('**/api/products', async (route) => {

      // Simulate a 3-second network delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          products: [
            {
              id: 1,
              title: 'Delayed Product',
              price: 499
            }
          ]
        })
      });

    });

    const response = await page.evaluate(async () => {
      const res = await fetch('/api/products');
      return {
        status: res.status,
        data: await res.json()
      };
    });

    expect(response.status).toBe(200);
    expect(response.data.products[0].title)
      .toBe('Delayed Product');

  });


  // TEST 5: Block API request
  test('should handle blocked API request', async ({ page }) => {

    await page.route('**/api/products', async (route) => {
      await route.abort('failed');
    });

    const result = await page.evaluate(async () => {

      try {
        await fetch('/api/products');
        return 'success';

      } catch (error) {
        return 'failed';
      }

    });

    expect(result).toBe('failed');

  });

});
