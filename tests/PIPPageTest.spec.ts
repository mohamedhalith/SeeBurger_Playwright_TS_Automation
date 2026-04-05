import { test, expect } from '@playwright/test';
import { PageManager } from '../pages/PageManager';
import { credentials, employeeTestData } from '../config/config';

// Helper function to generate a random 5-digit number
function generateRandom5DigitNumber(): string {
  return Math.floor(10000 + Math.random() * 90000).toString();
}

// Helper function to perform login (only when not using auth state)
async function loginIfNeeded(pageManager: PageManager, page: any, username: string, password: string): Promise<void> {
  // Check if we're already on dashboard (authenticated via storageState)
  const currentURL = page.url();
  const isOnDashboard = currentURL.includes('/dashboard') || currentURL.includes('/index');

  if (!isOnDashboard) {
    // Navigate to login page and verify we're on the correct page
    await pageManager.loginPage.navigateToLoginPage('/web/index.php/auth/login');
    await expect(page).toHaveURL(/.*\/login/);

    // Perform login with credentials from config
    await pageManager.loginPage.login(username, password);
    await pageManager.loginPage.assertLoginSuccessful();
  }
}

// Test data for employee creation is now imported from config file

test.describe('PIM Employee Management', { tag: ['@pim', '@employee'] }, () => {
  employeeTestData.forEach((employeeData) => {
    test(`test PIM employee creation and search - ${credentials.username} - ${employeeData.firstName} ${employeeData.lastName}`, {
      tag: ['@creation', '@search']
    }, async ({ page }) => {
    const pageManager = new PageManager(page);
    await pageManager.initialize();
    const employeeId = generateRandom5DigitNumber();

    // Perform login only if not already authenticated
    await loginIfNeeded(pageManager, page, credentials.username, credentials.password);

    // Take screenshot after login
    await page.screenshot({ path: `test-results/screenshot-login-${employeeData.firstName}.png` });

    // Navigate to PIM
    await pageManager.pipPage.navigateToPIM();
    await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: 'Add Employee' })).toBeVisible();

    // Open Add Employee form
    await pageManager.pipPage.openAddEmployee();
    await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Last Name' })).toBeVisible();

    // Fill and save employee details with parametrized test data
    await pageManager.pipPage.fillEmployeeDetails(employeeId, employeeData.title, employeeData.firstName, employeeData.lastName);
    await pageManager.pipPage.saveEmployee();
    await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();

    // Take screenshot after employee creation
    await page.screenshot({ path: `test-results/screenshot-employee-created-${employeeData.firstName}.png` });

    // Navigate to Employee List
    await pageManager.pipPage.openEmployeeList();
    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();

    // Search for the employee
    await pageManager.pipPage.searchEmployee(employeeId);
    await pageManager.pipPage.verifyRecordFound();
    await expect(page.getByText(employeeId)).toBeVisible();

    // Take screenshot after employee search
    await page.screenshot({ path: `test-results/screenshot-employee-found-${employeeData.firstName}.png` });

    // Open employee details
    await pageManager.pipPage.openEmployeeById(employeeId);
    await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
  });
});

// Parametrized test for employee deletion
employeeTestData.forEach((employeeData) => {
    test(`test PIM employee deletion - ${credentials.username} - ${employeeData.firstName} ${employeeData.lastName}`, {
      tag: ['@deletion']
    }, async ({ page }) => {
    const pageManager = new PageManager(page);
    await pageManager.initialize();
    const employeeId = generateRandom5DigitNumber();

    // Perform login only if not already authenticated
    await loginIfNeeded(pageManager, page, credentials.username, credentials.password);

    // Take screenshot after login
    await page.screenshot({ path: `test-results/screenshot-login-deletion-${employeeData.firstName}.png` });

    // Navigate to PIM and add employee
    await pageManager.pipPage.navigateToPIM();
    await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();
    await pageManager.pipPage.openAddEmployee();
    await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();
    await pageManager.pipPage.fillEmployeeDetails(employeeId, employeeData.title, employeeData.firstName, employeeData.lastName);
    await pageManager.pipPage.saveEmployee();
    await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();

    // Take screenshot after employee creation for deletion test
    await page.screenshot({ path: `test-results/screenshot-employee-created-deletion-${employeeData.firstName}.png` });

    // Search for the employee in Employee List
    await pageManager.pipPage.openEmployeeList();
    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
    await pageManager.pipPage.searchEmployee(employeeId);
    await pageManager.pipPage.verifyRecordFound();
    await expect(page.getByText(employeeId)).toBeVisible();

    // Take screenshot after employee found for deletion
    await page.screenshot({ path: `test-results/screenshot-employee-found-deletion-${employeeData.firstName}.png` });

    // Delete the employee
    await pageManager.pipPage.deleteEmployee();
    await expect(page.locator('//span[contains(.,"No Records Found")]')).toBeVisible();
    await expect(page.getByText(employeeId)).not.toBeVisible();

    // Take screenshot after employee deletion
    await page.screenshot({ path: `test-results/screenshot-employee-deleted-${employeeData.firstName}.png` });
  });
});
});