class LoginPage {
  // Sai: field chạy TRƯỚC thân constructor, lúc này this.user chưa được gán
  emailText = this.user.email;

  constructor(user) {
    this.user = user;
  }
}

const loginPage = new LoginPage({ email: 'admin@example.com' });
console.log(loginPage.emailText);
