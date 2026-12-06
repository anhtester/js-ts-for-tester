class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }

  open() {
    console.log(`Mở trang ${this.url}`);
  }
}

class LoginPage extends BasePage {
  constructor() {
    this.emailLabel = 'Email Address';
    super('/admin/authentication');
  }

  login(email) {
    console.log(`Điền "${email}" vào ô ${emailLabel}`);
    console.log(email.includes('@') ? 'PASS' : 'FAIL');
  }
}

const loginPage = LoginPage();
loginPage.open();
loginPage.login('admin@example.com');
