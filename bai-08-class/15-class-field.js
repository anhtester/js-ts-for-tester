class LoginPage {
  // Class field: khai báo thuộc tính ngay trong thân class, ngoài constructor
  path = '/admin/authentication';
  timeout = 30000;

  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }
}

const loginPage = new LoginPage('https://crm.anhtester.com');
console.log(loginPage);
