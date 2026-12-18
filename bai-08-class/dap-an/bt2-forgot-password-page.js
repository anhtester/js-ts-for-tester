// ===== 1. Class cha: phần mà trang nào cũng có =====
class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }

  open() {
    console.log(`  Mở trang ${this.url}`);
  }
}

// ===== 2. Class trang đăng nhập: gom tên các ô và thao tác của MỘT trang =====
class LoginPage extends BasePage {
  constructor() {
    super('/admin/authentication');
    this.emailLabel = 'Email Address';
    this.passwordLabel = 'Password';
    this.loginButtonName = 'Login';
  }

  login(email) {
    console.log(`  Điền "${email}" vào ô ${this.emailLabel}`);
    console.log(`  Điền mật khẩu vào ô ${this.passwordLabel}`);
    console.log(`  Bấm nút ${this.loginButtonName}`);
  }
}

// ===== 2b. Class trang Quên mật khẩu: chỉ viết phần riêng, KHÔNG sửa BasePage =====
class ForgotPasswordPage extends BasePage {
  constructor() {
    super('/admin/authentication/forgot_password');
    this.emailLabel = 'Email Address';
    this.confirmButtonName = 'Confirm';
  }

  requestReset(email) {
    console.log(`  Điền "${email}" vào ô ${this.emailLabel}`);
    console.log(`  Bấm nút ${this.confirmButtonName}`);
  }
}

// ===== 3. Hàm chạy test giả: in tên test rồi gọi callback =====
function fakeTest(name, testFn) {
  console.log(`▶ ${name}`);
  testFn();
}

// ===== 4. Test: chỉ gọi method của class trang =====
fakeTest('Mở trang đăng nhập Admin', () => {
  const loginPage = new LoginPage();
  loginPage.open();
});

fakeTest('Đăng nhập bằng tài khoản Admin', () => {
  const loginPage = new LoginPage();
  loginPage.open();
  loginPage.login('admin@example.com');
});

fakeTest('Yêu cầu đặt lại mật khẩu Admin', () => {
  const forgotPasswordPage = new ForgotPasswordPage();
  forgotPasswordPage.open();
  forgotPasswordPage.requestReset('admin@example.com');
});
