const { test, expect } = require('@playwright/test');

test('Add item to cart', async ({ page }) => {

  await page.goto('https://www.saucedemo.com');

  await page.fill('#user-name', 'standard_user');

  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');

  // Add product
  await page.click('#add-to-cart-sauce-labs-backpack');

  // Open cart
  await page.click('.shopping_cart_link');

  // Verify item exists in cart
  await expect(page.locator('.inventory_item_name'))
    .toContainText('Sauce Labs Backpack');

});