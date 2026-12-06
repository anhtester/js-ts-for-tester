class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }
}

class LoginPage extends BasePage {
  constructor() {
    // Sai: dùng this trước khi gọi super()
    this.emailLabel = 'Email Address';
    super('/admin/authentication');
  }
}

const loginPage = new LoginPage();
console.log(loginPage.url);
