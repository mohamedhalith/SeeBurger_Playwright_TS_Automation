import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class PIPPage extends BasePage {
  // XPath and selector constants
  private readonly PIM_LINK = 'PIM';
  private readonly PIM_HEADING = 'Employee Information';
  private readonly ADD_EMPLOYEE_LINK = 'Add Employee';
  private readonly ADD_EMPLOYEE_HEADING = 'Add Employee';
  private readonly SAVE_BUTTON = 'Save';
  private readonly PERSONAL_DETAILS_HEADING = '//h6[normalize-space()="Personal Details"]';
  private readonly EMPLOYEE_LIST_LINK = 'Employee List';
  private readonly SEARCH_BUTTON = 'Search';
  private readonly EMPLOYEE_ID_INPUT = '(//input[@class="oxd-input oxd-input--active"])[last()]';
  private readonly RECORD_FOUND_TEXT = '//span[contains(.,"(1) Record Found")]';
  private readonly DELETE_ICON = '//i[@class="oxd-icon bi-trash"]';
  private readonly DELETE_CONFIRMATION_TEXT = 'text=The selected record will be';
  private readonly YES_DELETE_BUTTON = ' Yes, Delete';
  private readonly NO_RECORDS_FOUND_TEXT = '//span[contains(.,"No Records Found")]';

  constructor(page: Page) {
    super(page);
  }

  async navigateToPIM() {
    const pimLink = this.page.getByRole('link', { name: this.PIM_LINK });
    await this.clickElement(pimLink);
    const pimHeading = this.page.getByRole('heading', { name: this.PIM_HEADING });
    await this.expectToBeVisible(pimHeading);
  }

  async openAddEmployee() {
    const addEmployeeLink = this.page.getByRole('listitem').filter({ hasText: this.ADD_EMPLOYEE_LINK });
    await this.clickElement(addEmployeeLink);
    const addEmployeeHeading = this.page.getByRole('heading', { name: this.ADD_EMPLOYEE_HEADING });
    await this.expectToBeVisible(addEmployeeHeading);
  }

  async fillEmployeeDetails(employeeId: string, firstName: string, middleName: string, lastName: string) {
    const employeeIdField = this.page.getByRole('textbox').nth(4);
    await this.fillElement(employeeIdField, employeeId);

    const firstNameField = this.page.getByRole('textbox', { name: 'First Name' });
    await this.fillElement(firstNameField, firstName);

    const middleNameField = this.page.getByRole('textbox', { name: 'Middle Name' });
    await this.fillElement(middleNameField, middleName);

    const lastNameField = this.page.getByRole('textbox', { name: 'Last Name' });
    await this.fillElement(lastNameField, lastName);
  }

  async saveEmployee() {
    const saveButton = this.page.getByRole('button', { name: this.SAVE_BUTTON });
    await this.clickElement(saveButton);
    const personalDetailsHeading = this.page.locator(this.PERSONAL_DETAILS_HEADING);
    await this.expectToBeVisible(personalDetailsHeading);
  }

  async openEmployeeList() {
    const employeeListLink = this.page.getByRole('link', { name: this.EMPLOYEE_LIST_LINK });
    await this.clickElement(employeeListLink);
    const searchButton = this.page.getByRole('button', { name: this.SEARCH_BUTTON });
    await this.expectToBeVisible(searchButton);
  }

  async searchEmployee(employeeId: string) {
    const employeeIdInput = this.page.locator(this.EMPLOYEE_ID_INPUT);
    await this.fillElement(employeeIdInput, employeeId);
    const searchButton = this.page.getByRole('button', { name: this.SEARCH_BUTTON });
    await this.clickElement(searchButton);
    await this.waitForTimeout(2000); // Wait for search results to load
  }

  async verifyRecordFound() {
    const recordFoundText = this.page.locator(this.RECORD_FOUND_TEXT);
    await this.expectToBeVisible(recordFoundText);
    // Take screenshot after verifying record is found
    await this.takeScreenshot('record-found-screenshot.png');
  }

  async deleteEmployee() {
    const deleteIcon = this.page.locator(this.DELETE_ICON);
    await this.expectToBeVisible(deleteIcon);
    await this.clickElement(deleteIcon);

    const confirmationText = this.page.locator(this.DELETE_CONFIRMATION_TEXT);
    await this.expectToBeVisible(confirmationText);

    const yesDeleteButton = this.page.getByRole('button', { name: this.YES_DELETE_BUTTON });
    await this.clickElement(yesDeleteButton);

    const noRecordsFoundText = this.page.locator(this.NO_RECORDS_FOUND_TEXT);
    await this.expectToBeVisible(noRecordsFoundText);
  }

  async openEmployeeById(employeeId: string) {
    const employeeIdText = this.page.getByText(employeeId);
    await this.clickElement(employeeIdText);
  }
}
