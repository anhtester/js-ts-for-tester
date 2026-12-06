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
    // Sửa 1: super(...) lên dòng đầu constructor, rồi mới dùng this
    super('/admin/authentication');
    this.emailLabel = 'Email Address';
  }

  login(email) {
    // Sửa 2: đọc thuộc tính phải qua this.
    console.log(`Điền "${email}" vào ô ${this.emailLabel}`);
    // Sửa 3: bỏ dòng in PASS/FAIL - class trang chỉ thao tác, việc kiểm tra để ở test
  }
}

// Sửa 4: tạo object phải có new
const loginPage = new LoginPage();
loginPage.open();
loginPage.login('admin@example.com');
