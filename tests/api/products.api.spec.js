
import { test, expect } from '@playwright/test';
import { ApiHelper } from '../../utils/apiHelper.js';

test.describe('ShopSure - Product API Tests', () => {

  let api;

  test.beforeEach(async ({ request }) => {
    api = new ApiHelper(request);
  });

  // TEST 1: Get all products
  test('should retrieve all products successfully', async () => {

    const response = await api.get('/products');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.products).toBeInstanceOf(Array);
    expect(body.products.length).toBeGreaterThan(0);
    expect(body.total).toBeGreaterThan(0);

  });

  // TEST 2: Get product by ID
  test('should retrieve product by valid ID', async () => {

    const response = await api.get('/products/1');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.title).toBeTruthy();
    expect(body.price).toBeGreaterThan(0);

  });

  // TEST 3: Search products
  test('should search products by keyword', async () => {

    const response = await api.get(
      '/products/search?q=phone'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.products).toBeInstanceOf(Array);
    expect(body.products.length).toBeGreaterThan(0);

    expect(
      body.products.some(product =>
        product.title.toLowerCase().includes('phone')
      )
    ).toBeTruthy();

  });

  // TEST 4: Validate response headers
  test('should return JSON content type', async () => {

    const response = await api.get('/products');

    expect(response.status()).toBe(200);

    expect(
      response.headers()['content-type']
    ).toContain('application/json');

  });

  // TEST 5: Validate product response structure
  test('should return expected product properties', async () => {

    const response = await api.get('/products/1');

    const body = await response.json();

    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('title');
    expect(body).toHaveProperty('description');
    expect(body).toHaveProperty('price');
    expect(body).toHaveProperty('category');
    expect(body).toHaveProperty('rating');
    expect(body).toHaveProperty('stock');

  });

  // TEST 6: Create product
  test('should create a new product successfully', async () => {

    const newProduct = {
      title: 'ShopSure Automation Product',
      price: 499,
      description: 'Product created using Playwright API',
      category: 'beauty'
    };

    const response = await api.post(
      '/products/add',
      newProduct
    );

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.title).toBe(newProduct.title);
    expect(body.price).toBe(newProduct.price);
    expect(body.id).toBeTruthy();

  });

  // TEST 7: Update product
  test('should update an existing product', async () => {

    const updatedProduct = {
      title: 'Updated ShopSure Product',
      price: 799
    };

    const response = await api.put(
      '/products/1',
      updatedProduct
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.title).toBe(updatedProduct.title);
    expect(body.price).toBe(updatedProduct.price);

  });

  // TEST 8: Partially update product
  test('should partially update product price', async () => {

    const updatedData = {
      price: 899
    };

    const response = await api.patch(
      '/products/1',
      updatedData
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.price).toBe(899);

  });

  // TEST 9: Delete product
  test('should delete a product successfully', async () => {

    const response = await api.delete('/products/1');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.isDeleted).toBe(true);
    expect(body.id).toBe(1);

  });

  // TEST 10: Invalid product ID
  test('should return 404 for invalid product ID', async () => {

    const response = await api.get('/products/99999');

    expect(response.status()).toBe(404);

  });

});
