// Lấy class cha từ file nằm cùng thư mục pages/
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  constructor() {
    super('/admin/authentication');
    this.emailLabel = 'Email Address';
    this.passwordLabel = 'Password';
    this.loginButtonName = 'Login';
  }

  login(email) {
    console.log(`Điền "${email}" vào ô ${this.emailLabel}`);
    console.log(`Điền mật khẩu vào ô ${this.passwordLabel}`);
    console.log(`Bấm nút ${this.loginButtonName}`);
  }
}
