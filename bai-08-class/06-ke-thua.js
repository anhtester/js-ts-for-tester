// Class cha: phần mà trang nào cũng có
class BasePage {
  constructor(path, title) {
    this.url = `https://crm.anhtester.com${path}`;
    this.title = title;
  }

  open() {
    console.log(`Mở trang ${this.url}`);
  }

  getTitle() {
    return this.title;
  }
}

// Class con: có mọi thứ của BasePage, thêm phần riêng của trang đăng nhập
class LoginPage extends BasePage {
  constructor() {
    // super(...) gọi constructor của class cha
    super('/admin/authentication', 'Perfex CRM | Anh Tester Demo - Login');
    this.emailLabel = 'Email Address';
  }

  login(email) {
    console.log(`Điền "${email}" vào ô ${this.emailLabel} rồi bấm Login`);
  }
}

const loginPage = new LoginPage();
loginPage.open();                     // method kế thừa từ BasePage
console.log(loginPage.getTitle());    // method kế thừa từ BasePage
loginPage.login('admin@example.com'); // method riêng của LoginPage
console.log(loginPage);
