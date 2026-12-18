class LoginPage {
  // Sai: field chạy TRƯỚC thân constructor, lúc này this.page chưa được gán
  loginButton = this.page.getByRole('button', { name: 'Login' });

  constructor(page) {
    this.page = page;
  }
}

const fakePage = { getByRole: () => 'nút Login' };
const loginPage = new LoginPage(fakePage);
console.log(loginPage.loginButton);
