export default class InboxPage {
  constructor(context) {
    this.context = context;
    this.inboxUrl = "https://putsbox.com/consult/inspect?utm_source=chatgpt.com";
    this.htmlLink = 'a:has-text("HTML")';
    this.otpSelector = 'table[role="presentation"] p#otpnumber';
  }

  async getOtpFromMail() {
    const inboxPage = await this.context.newPage();
    await inboxPage.goto(this.inboxUrl);

    await inboxPage.reload();
    await inboxPage.waitForSelector('table.requests-header');

    const rows = await inboxPage.locator('table.requests-header tbody tr').all();
    if (rows.length === 0) {
      throw new Error('No emails found in inbox');
    }

    const latestRow = rows[0];
    await latestRow.locator(this.htmlLink).click();

    const [otpPage] = await Promise.all([
      this.context.waitForEvent('page'),
      inboxPage.waitForTimeout(500),
    ]);

    await otpPage.waitForLoadState();
    await otpPage.waitForSelector(this.otpSelector);

    const otp = await otpPage.textContent(this.otpSelector);

    await otpPage.close();
    await inboxPage.close();

    return otp.trim();
  }
}
