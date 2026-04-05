import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { PIPPage } from './PIPPage';
import { BasePage } from './BasePage';

export class PageManager {
  private page: Page;
  private _loginPage: LoginPage;
  private _pipPage: PIPPage;
  private _basePage: BasePage;

  constructor(page: Page) {
    this.page = page;
    this._loginPage = new LoginPage(page);
    this._pipPage = new PIPPage(page);
    this._basePage = new BasePage(page);
  }

  /**
   * Get the LoginPage instance
   */
  get loginPage(): LoginPage {
    return this._loginPage;
  }

  /**
   * Get the PIPPage instance
   */
  get pipPage(): PIPPage {
    return this._pipPage;
  }

  /**
   * Get the BasePage instance for common utilities
   */
  get basePage(): BasePage {
    return this._basePage;
  }

  /**
   * Get the underlying Playwright Page instance
   */
  getPage(): Page {
    return this.page;
  }

  /**
   * Initialize the PageManager with common setup
   */
  async initialize() {
    // Add any common initialization logic here
    // For example, setting default timeouts, viewport size, etc.
    await this.page.setViewportSize({ width: 1280, height: 720 });

    // You can add more initialization steps as needed
    // await this.page.context().addCookies([...]);
    // await this.page.route('**/*', (route) => route.continue());
  }

  /**
   * Clean up resources
   */
  async dispose() {
    // Add cleanup logic if needed
    // This method can be called in afterEach or afterAll hooks
  }
}