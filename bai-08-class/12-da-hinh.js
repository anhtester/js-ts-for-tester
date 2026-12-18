const baseUrl = 'https://crm.anhtester.com';

class LoginPage {
  getPath() {
    return '/admin/authentication';
  }

  open() {
    console.log(`Mở trang ${baseUrl}${this.getPath()}`);
  }
}

// Trang đăng nhập của Customer chỉ khác đường dẫn: viết lại đúng một method
class CustomerLoginPage extends LoginPage {
  getPath() {
    return '/authentication/login';
  }
}

const loginPages = [new LoginPage(), new CustomerLoginPage()];

// Cùng một lời gọi open(), mỗi object chạy theo cách của class mình
for (const loginPage of loginPages) {
  loginPage.open();
}
