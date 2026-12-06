import BasePage from './BasePage.ts';
import type { FakePage, LoginData } from '../types.ts';

export default class LoginPage extends BasePage {
  constructor(page: FakePage) {
    super(page, '/admin/authentication');
  }

  async login(data: LoginData): Promise<void> {
    await this.page.fill('Email Address', data.email);
    await this.page.fill('Password', data.password);
    await this.page.click('Login');
  }
}
