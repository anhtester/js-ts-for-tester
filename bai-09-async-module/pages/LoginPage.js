import BasePage from './BasePage.js';
import { delay } from '../utils/delay.js';

export default class LoginPage extends BasePage {
  constructor() {
    super('/admin/authentication');
    this.emailLabel = 'Email Address';
    this.passwordLabel = 'Password';
    this.loginButtonName = 'Login';
  }

  async login(email) {
    await delay(300);
    console.log(`Điền "${email}" vào ô ${this.emailLabel}`);
    await delay(300);
    console.log(`Điền mật khẩu vào ô ${this.passwordLabel}`);
    await delay(300);
    console.log(`Bấm nút ${this.loginButtonName}`);
  }
}
