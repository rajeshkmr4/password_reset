export default class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = 'input[name="email"]';
    this.passwordInput = 'input[name="password"]';
    this.submitBtn = 'button[type="submit"]';
    this.forgotPwdLink = 'div.jss5 p.MuiTypography-root';
  }

  async gotoForgotPassword() {
    try {
      await this.page.waitForSelector(this.forgotPwdLink);
      await this.page.click(this.forgotPwdLink);
    } catch (error) {
      throw new Error(`Failed to navigate to forgot password: ${error.message}`);
    }
  }

  async login(email, password) {
    try {
      await this.page.waitForSelector(this.emailInput, { timeout: 10000 });
      await this.page.fill(this.emailInput, email);
      await this.page.waitForSelector(this.passwordInput);
      await this.page.fill(this.passwordInput, password);
      await this.page.click(this.submitBtn);
    } catch (error) {
      throw new Error(`Failed to login: ${error.message}`);
    }
  }
}
