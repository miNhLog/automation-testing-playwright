const { test, expect } = require('@playwright/test');

test('Search or filter products', async ({ page }) => {

  await page.goto('https://www.saucedemo.com');

  await page.fill('#user-name', 'standard_user');

  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');

  // Filter products Z to A
  await page.selectOption('.product_sort_container', 'za');

  // Verify products displayed
  await expect(page.locator('.inventory_item').first()).toBeVisible();

});