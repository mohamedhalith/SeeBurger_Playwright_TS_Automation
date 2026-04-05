import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // XPath selectors
  private readonly USERNAME_INPUT_XPATH = '//input[@name="username"]';
  private readonly PASSWORD_INPUT_XPATH = '//input[@name="password"]';
  private readonly LOGIN_BUTTON_XPATH = '//button[@type="submit"]';
  private readonly USER_MENU_XPATH = '//li[@class="oxd-userdropdown"]';
  private readonly LOGOUT_LINK_XPATH = '//a[text()="Logout"]';
  private readonly ERROR_MESSAGE_XPATH = 'text=Invalid credentials';
  private readonly DASHBOARD_TEXT = 'h6:has-text("Dashboard")';

  // Locators
  private usernameInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = this.page.locator(this.USERNAME_INPUT_XPATH);
    this.passwordInput = this.page.locator(this.PASSWORD_INPUT_XPATH);
    this.loginButton = this.page.locator(this.LOGIN_BUTTON_XPATH);
  }

  async navigateToLoginPage(url: string) {
    await this.navigateTo(url);
  }

  async enterUsername(username: string) {
    await this.fillElement(this.usernameInput, username);
  }

  async enterPassword(password: string) {
    await this.fillElement(this.passwordInput, password);
  }

  async clickLoginButton() {
    await this.clickElement(this.loginButton);
  }

  async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async assertLoginSuccessful() {
    // Assert that dashboard is visible after login
    await this.expectToBeVisible(this.page.locator(this.DASHBOARD_TEXT));
  }

  async clickUserMenu() {
    // Click on the user profile/menu icon
    const userMenu = this.page.locator(this.USER_MENU_XPATH);
    await this.clickElement(userMenu);
    await this.waitForTimeout(1000); // Wait for menu to appear
  }

  async clickLogout() {
    // Click on logout menu item
    const logoutLink = this.page.locator(this.LOGOUT_LINK_XPATH);
    await this.clickElement(logoutLink);
  }

  async logout() {
    await this.clickUserMenu();
    await this.clickLogout();
  }

  async assertErrorMessageVisible() {
    // Assert that error message is visible
    await this.expectToBeVisible(this.page.locator(this.ERROR_MESSAGE_XPATH));
  }
}
