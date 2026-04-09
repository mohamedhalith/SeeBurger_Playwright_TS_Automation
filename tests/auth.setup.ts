import { chromium } from '@playwright/test';
import { PageManager } from '../pages/PageManager';
import { credentials } from '../config/config';

export async function loginAndSaveStorageState(storageStatePath = 'playwright/.auth/user.json') {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    baseURL: 'https://opensource-demo.orangehrmlive.com',
  });
  const page = await context.newPage();

  const pageManager = new PageManager(page);
  await pageManager.initialize();
  await pageManager.loginPage.navigateToLoginPage('/web/index.php/auth/login');
  await pageManager.loginPage.login(credentials.username, credentials.password);
  await pageManager.loginPage.assertLoginSuccessful();
  await context.storageState({ path: storageStatePath });
  await browser.close();
}

// Playwright globalSetup entrypoint
export default async function globalSetup() {
  await loginAndSaveStorageState();
}