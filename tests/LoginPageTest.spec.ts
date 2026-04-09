import { test, expect } from '@playwright/test';
import { PageManager } from '../pages/PageManager';

test('test login functionality with valid credentials', async ({ page }) => {
  const pageManager = new PageManager(page);
  await pageManager.initialize();

  // Navigate to login page and verify we're on the correct page
  await pageManager.loginPage.navigateToLoginPage('/web/index.php/auth/login');
  await expect(page).toHaveURL(/.*\/login/);
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

  // Perform login
  await pageManager.loginPage.login('Admin', 'admin123');

  // Verify successful login
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'PIM' })).toBeVisible();
  await expect(page).toHaveURL(/.*\/dashboard/);
   // 3. Save the storage state to a file
  await page.context().storageState({ path: 'auth.json' });
});


test('test logout functionality', async ({ page }) => {
  const pageManager = new PageManager(page);
  await pageManager.initialize();

  // Login first
  await pageManager.loginPage.navigateToLoginPage('/web/index.php/auth/login');
  await pageManager.loginPage.login('Admin', 'admin123');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible({ timeout: 10000 });

  // Verify user menu is available before logout
  await expect(page.locator('//li[@class="oxd-userdropdown"]')).toBeVisible();

  // Perform logout
  await pageManager.loginPage.logout();

  // Verify logout was successful
  await expect(page).toHaveURL(/.*\/login/i, { timeout: 10000 });
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).not.toBeVisible();
});

test('test user cant login with invalid credentials', async ({ page }) => {
  const pageManager = new PageManager(page);
  await pageManager.initialize();

  // Navigate to login page
  await pageManager.loginPage.navigateToLoginPage('/web/index.php/auth/login');
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();

  // Attempt login with invalid credentials
  await pageManager.loginPage.login('asdf', 'asdfasf');

  // Verify error message is displayed and user remains on login page
  await expect(page.getByText('Invalid credentials')).toBeVisible({ timeout: 10000 });
  await expect(page).toHaveURL(/.*\/login/);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).not.toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
});



