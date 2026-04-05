import { chromium } from '@playwright/test';
import { PageManager } from '../pages/PageManager';
import { credentials } from '../config/config';

async function globalSetup() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    baseURL: 'https://opensource-demo.orangehrmlive.com',
  });
  const page = await context.newPage();

  const pageManager = new PageManager(page);
  await pageManager.initialize();

  // Navigate to login page
  await pageManager.loginPage.navigateToLoginPage('/web/index.php/auth/login');

  // Perform login with demo credentials from config
  await pageManager.loginPage.login(credentials.username, credentials.password);

  // Verify successful login
  await pageManager.loginPage.assertLoginSuccessful();

  // Save authentication state
  await context.storageState({ path: 'playwright/.auth/user.json' });

  await browser.close();
}

export default globalSetup;