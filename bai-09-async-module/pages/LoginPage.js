import BasePage from './BasePage.js';

export default class LoginPage extends BasePage {
  constructor(page) {
    super(page, '/admin/authentication');
  }

  async login(email) {
    await this.page.fill('Email Address', email);
    await this.page.fill('Password', process.env.ADMIN_PASSWORD);
    await this.page.click('Login');
  }
}
