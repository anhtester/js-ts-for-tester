import BasePage from '../pages/BasePage.ts';
import type { FakePage } from '../types.ts';
import type { LoginData } from './bt2-types.ts';

export default class LoginPage extends BasePage {
  constructor(page: FakePage) {
    super(page, '/admin/authentication');
  }

  async login(data: LoginData): Promise<void> {
    await this.page.fill('Email Address', data.email);
    await this.page.fill('Password', data.password);
    if (data.rememberMe) {
      await this.page.click('Remember me');
    }
    await this.page.click('Login');
  }
}
