import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import InboxPage from '../pages/InboxPage';
import RestPasswordPage from '../pages/RestPassowrd.js';
import { generateNewPassword } from '../utils/passwordHelper';

test('Reset password and login flow', async ({ page, context }) => {
  const email = "consult@putsbox.com";
  const loginPage = new LoginPage(page);
  const forgotPasswordPage = new ForgotPasswordPage(page);
  const inboxPage = new InboxPage(context);
  const restPasswordPage = new RestPasswordPage(page);

  // 1. Navigate to login page
  await page.goto("https://flash.lyfngo.io/?utm_source=chatgpt.com");

  // 2. Go to forgot password page
  await loginPage.gotoForgotPassword();
  await forgotPasswordPage.resetPassword(email);

  // 3. Get OTP from inbox
  const otp = await inboxPage.getOtpFromMail();
  console.log("OTP received successfully");

  // 4. Verify OTP
  await forgotPasswordPage.verifyOtp(otp);

  // 5. Generate & set new password
  const newPassword = generateNewPassword();
  console.log("New password generated");
  await restPasswordPage.setNewPassword(newPassword);

  // 6. Login with new password
  await loginPage.login(email, newPassword);

  // 7. Validate login success → home page
  await expect(page.locator("div#fuse-layout")).toBeVisible();
});
