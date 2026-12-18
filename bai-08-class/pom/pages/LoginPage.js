// Lấy class cha từ file nằm cùng thư mục pages/
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page, '/admin/authentication');
    this.emailLabel = 'Email Address';
    this.passwordLabel = 'Password';
    this.loginButtonName = 'Login';
  }

  login(email, password) {
    this.page.fill(this.emailLabel, email);
    this.page.fill(this.passwordLabel, password);
    this.page.click(this.loginButtonName);
  }
}
