/**
 * password reset functionality
 */
export default class RestPasswordPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.newPwdInput = 'input[name="New Password*"]';
    this.confirmPwdInput = 'input[name="Confirm Password*"]';
    this.submitBtn = 'button[type="submit"]';
  }

  /**
   * Sets new password
   * @param {string} password
   */
  async setNewPassword(password) {
    await this.page.waitForSelector(this.newPwdInput, { state: 'visible', timeout: 60000 });
    await this.page.fill(this.newPwdInput, password);
    await this.page.waitForSelector(this.confirmPwdInput, { state: 'visible', timeout: 60000 });
    await this.page.fill(this.confirmPwdInput, password);
    await this.page.waitForSelector(this.submitBtn, { state: 'visible', timeout: 60000 });
    await this.page.click(this.submitBtn);
  }
}
