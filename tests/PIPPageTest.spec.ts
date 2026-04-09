import { test as base, expect } from '@playwright/test';
import { loginAndSaveStorageState } from './auth.setup';

// Ensure login and storage state before all tests
const test = base.extend({
  storageState: async ({}, use) => {
    await loginAndSaveStorageState();
    await use('playwright/.auth/user.json');
  },
});
import { PageManager } from '../pages/PageManager';
import { credentials, employeeTestData } from '../config/config';

// Helper function to generate a random 5-digit number
function generateRandom5DigitNumber(): string {
  return Math.floor(10000 + Math.random() * 90000).toString();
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



    // No login needed, authentication handled by storageState


    // Always navigate to Employee List after using storageState
    await page.goto('/web/index.php/pim/viewEmployeeList');
    // Wait for the PIM link in the sidebar to be visible
    await expect(page.getByRole('link', { name: 'PIM' })).toBeVisible();
    // Click the PIM link to ensure you are in the correct module
    await page.getByRole('link', { name: 'PIM' }).click();
    // Now assert for a heading that actually exists (adjust as needed)
    // Assert for the unique heading 'Employee Information' after navigation
    await expect(page.getByRole('heading', { name: 'Employee Information' })).toBeVisible();

    // // Take screenshot after login
    // await page.screenshot({ path: `test-results/screenshot-login-${employeeData.firstName}.png` });


    // Navigate to PIM
    await pageManager.pipPage.navigateToPIM();
    await expect(page.getByRole('heading', { name: 'Employee Information' })).toBeVisible();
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


    // No login needed, authentication handled by storageState

    // Take screenshot after login
    await page.screenshot({ path: `test-results/screenshot-login-deletion-${employeeData.firstName}.png` });


    // Always navigate to Employee List after using storageState
    await page.goto('/web/index.php/pim/viewEmployeeList');
    // Wait for the PIM link in the sidebar to be visible
    await expect(page.getByRole('link', { name: 'PIM' })).toBeVisible();
    // Click the PIM link to ensure you are in the correct module
    await page.getByRole('link', { name: 'PIM' }).click();
    // Now assert for a heading that actually exists (adjust as needed)
    await expect(page.getByRole('heading', { name: 'Employee Information' })).toBeVisible();

    // Navigate to PIM and add employee
    await pageManager.pipPage.navigateToPIM();
    await expect(page.getByRole('heading', { name: 'Employee Information' })).toBeVisible();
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