import BasePage from '../pages/BasePage.ts';
import { delay } from '../utils/delay.ts';
import type { LoginData } from './bt2-types.ts';

export default class LoginPage extends BasePage {
  private readonly emailLabel: string;
  private readonly passwordLabel: string;
  private readonly loginButtonName: string;

  constructor() {
    super('/admin/authentication');
    this.emailLabel = 'Email Address';
    this.passwordLabel = 'Password';
    this.loginButtonName = 'Login';
  }

  async login(data: LoginData): Promise<void> {
    await delay(100);
    console.log(`Điền "${data.email}" vào ô ${this.emailLabel}`);
    await delay(100);
    console.log(`Điền mật khẩu vào ô ${this.passwordLabel}`);
    if (data.rememberMe) {
      await delay(100);
      console.log('Tích ô Remember me');
    }
    await delay(100);
    console.log(`Bấm nút ${this.loginButtonName}`);
  }
}
