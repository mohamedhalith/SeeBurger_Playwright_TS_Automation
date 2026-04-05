import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navigation methods
  async navigateTo(url: string, options?: { waitUntil?: 'load' | 'domcontentloaded' | 'networkidle', timeout?: number }) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000, ...options });
    await this.page.waitForLoadState('networkidle');
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  async waitForURL(url: string | RegExp, options?: { timeout?: number }) {
    await this.page.waitForURL(url, { timeout: 10000, ...options });
  }

  // Element interaction methods
  async clickElement(locator: Locator, options?: { timeout?: number }) {
    await locator.click({ timeout: 10000, ...options });
  }

  async fillElement(locator: Locator, text: string, options?: { timeout?: number }) {
    await locator.fill(text, { timeout: 10000, ...options });
  }

  async selectOption(locator: Locator, value: string, options?: { timeout?: number }) {
    await locator.selectOption(value, { timeout: 10000, ...options });
  }

  // Waiting methods
  async waitForElement(locator: Locator, state: 'visible' | 'hidden' | 'attached' | 'detached' = 'visible', timeout: number = 10000) {
    await locator.waitFor({ state, timeout });
  }

  async waitForTimeout(ms: number) {
    await this.page.waitForTimeout(ms);
  }

  // Screenshot methods
  async takeScreenshot(filename: string) {
    await this.page.screenshot({ path: filename, fullPage: true });
  }

  async takeElementScreenshot(locator: Locator, filename: string) {
    await locator.screenshot({ path: filename });
  }

  // Assertion helpers
  async expectToBeVisible(locator: Locator, options?: { timeout?: number }) {
    await expect(locator).toBeVisible({ timeout: 10000, ...options });
  }

  async expectNotToBeVisible(locator: Locator, options?: { timeout?: number }) {
    await expect(locator).not.toBeVisible({ timeout: 10000, ...options });
  }

  async expectToContainText(locator: Locator, text: string, options?: { timeout?: number }) {
    await expect(locator).toContainText(text, { timeout: 10000, ...options });
  }

  async expectToHaveText(locator: Locator, text: string, options?: { timeout?: number }) {
    await expect(locator).toHaveText(text, { timeout: 10000, ...options });
  }

  async expectToHaveValue(locator: Locator, value: string, options?: { timeout?: number }) {
    await expect(locator).toHaveValue(value, { timeout: 10000, ...options });
  }

  async expectToBeChecked(locator: Locator, options?: { timeout?: number }) {
    await expect(locator).toBeChecked({ timeout: 10000, ...options });
  }

  async expectToBeEnabled(locator: Locator, options?: { timeout?: number }) {
    await expect(locator).toBeEnabled({ timeout: 10000, ...options });
  }

  async expectPageToHaveURL(url: string | RegExp, options?: { timeout?: number }) {
    await expect(this.page).toHaveURL(url, { timeout: 10000, ...options });
  }

  // Utility methods
  async scrollToElement(locator: Locator) {
    await locator.scrollIntoViewIfNeeded();
  }

  async getText(locator: Locator): Promise<string> {
    return await locator.textContent() || '';
  }

  async getAttribute(locator: Locator, attribute: string): Promise<string | null> {
    return await locator.getAttribute(attribute);
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  async isEnabled(locator: Locator): Promise<boolean> {
    return await locator.isEnabled();
  }

  async isChecked(locator: Locator): Promise<boolean> {
    return await locator.isChecked();
  }

  // Keyboard and mouse actions
  async pressKey(key: string) {
    await this.page.keyboard.press(key);
  }

  async typeText(text: string, delay?: number) {
    await this.page.keyboard.type(text, { delay });
  }

  async hoverElement(locator: Locator) {
    await locator.hover();
  }

  async doubleClickElement(locator: Locator) {
    await locator.dblclick();
  }

  async rightClickElement(locator: Locator) {
    await locator.click({ button: 'right' });
  }

  // Dialog handling
  async acceptDialog() {
    this.page.on('dialog', async dialog => {
      await dialog.accept();
    });
  }

  async dismissDialog() {
    this.page.on('dialog', async dialog => {
      await dialog.dismiss();
    });
  }

  // Frame handling
  async switchToFrame(locator: Locator) {
    return await locator.contentFrame();
  }

  // Cookie and storage methods
  async getCookies() {
    return await this.page.context().cookies();
  }

  async addCookie(name: string, value: string, url?: string) {
    await this.page.context().addCookies([{ name, value, url: url || this.page.url() }]);
  }

  async clearCookies() {
    await this.page.context().clearCookies();
  }

  async getLocalStorage(key: string): Promise<string | null> {
    return await this.page.evaluate((k) => localStorage.getItem(k), key);
  }

  async setLocalStorage(key: string, value: string) {
    await this.page.evaluate(([k, v]) => localStorage.setItem(k, v), [key, value]);
  }

  // Console and network monitoring
  async listenToConsole(callback: (msg: any) => void) {
    this.page.on('console', callback);
  }

  async listenToNetwork(callback: (response: any) => void) {
    this.page.on('response', callback);
  }

  // Page information
  getCurrentURL(): string {
    return this.page.url();
  }

  getPageTitle(): Promise<string> {
    return this.page.title();
  }

  // Browser actions
  async goBack() {
    await this.page.goBack();
  }

  async goForward() {
    await this.page.goForward();
  }

  async reload() {
    await this.page.reload();
  }

  async setViewportSize(width: number, height: number) {
    await this.page.setViewportSize({ width, height });
  }

  // File upload
  async uploadFile(locator: Locator, filePath: string) {
    await locator.setInputFiles(filePath);
  }

  // Drag and drop
  async dragAndDrop(source: Locator, target: Locator) {
    await source.dragTo(target);
  }
}