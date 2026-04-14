import { test, expect } from '@playwright/test';

test('navigate to rahulshettyacademy login page', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Verify the page loaded successfully
  await expect(page).toHaveURL('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Check for login form elements
  const usernameInput = page.locator('input#username');
  const passwordInput = page.locator('input#password');
  const signInButton = page.locator('input#signInBtn');
  
  await expect(usernameInput).toBeVisible();
  await expect(passwordInput).toBeVisible();
  await expect(signInButton).toBeVisible();
  
  // Fill in credentials
  await usernameInput.fill('rahulshettyacademy');
  await passwordInput.fill('Learning@830$3mK2');
  
  // Click sign-in button and wait for navigation
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle' }),
    signInButton.click()
  ]);
  
  // Log page info for debugging
  console.log('Current URL:', page.url());
  console.log('Page title:', await page.title());
  
  // Try different selectors for products
  // Look for app-products or similar container
  await page.waitForTimeout(2000);
  
  // Find iPhone X using different selectors
  const iphoneXButton = page.locator('button').filter({ hasText: /iPhone X/i }).first();
  
  if (await iphoneXButton.count() > 0) {
    await iphoneXButton.click();
    console.log('iPhone X added to cart');
  } else {
    // Try finding by link or another method
    const iphoneLink = page.locator('a, button, div').filter({ hasText: /iPhone X/i }).first();
    if (await iphoneLink.count() > 0) {
      await iphoneLink.click();
      console.log('Clicked iPhone X');
    }
  }
  
  await page.waitForTimeout(1000);
});
