const { test, expect } = require('@playwright/test');

test('Login success', async ({ page }) => {

  // Open website
  await page.goto('https://www.saucedemo.com');

  // Enter username
  await page.fill('#user-name', 'standard_user');

  // Enter password
  await page.fill('#password', 'secret_sauce');

  // Click login
  await page.click('#login-button');

  // Verify login successful
  await expect(page).toHaveURL(/inventory/);

});