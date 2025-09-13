export default class ForgotPasswordPage {
  constructor(page) {
    this.page = page;
    this.inputBox = 'div.css-15ch2ay input';
    this.sendBtn = 'button.mt-32.css-1v421k';
    this.otpInputs = 'form div.jss39 input';
    this.verifyBtn = 'button:has-text("Verify")';
  }

  async resetPassword(email) {
    await this.page.fill(this.inputBox, email);
    await this.page.click(this.sendBtn);
  }

  async verifyOtp(otp) {
    if (!otp || otp.length === 0) {
      throw new Error('OTP is required');
    }
    
    const digits = otp.split('');
    const inputs = await this.page.$$(this.otpInputs);
    
    if (inputs.length === 0) {
      throw new Error('No OTP input fields found');
    }

    try {
      for (let i = 0; i < digits.length && i < inputs.length; i++) {
        if (!inputs[i]) {
          throw new Error(`OTP input field at index ${i} not found`);
        }
        await inputs[i].fill(digits[i]);
      }
    } catch (error) {
      throw new Error(`Failed to fill OTP inputs: ${error.message}`);
    }
    
    try {
      await this.page.click(this.verifyBtn);
    } catch (error) {
      throw new Error(`Failed to click verify button: ${error.message}`);
    }
  }
}
