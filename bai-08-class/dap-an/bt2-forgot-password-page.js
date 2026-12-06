// ===== 1. Trang giả: có các method cùng tên với page của Playwright, chỉ in ra log =====
const fakePage = {
  goto(url) {
    console.log(`  [page] goto ${url}`);
  },
  fill(label, value) {
    const shown = label === 'Password' ? '***' : value; // không in mật khẩu ra log
    console.log(`  [page] fill "${label}" = ${shown}`);
  },
  click(name) {
    console.log(`  [page] click "${name}"`);
  },
  title() {
    return 'Perfex CRM | Anh Tester Demo - Login';
  },
};

// ===== 2. Class cha: phần mà trang nào cũng có =====
class BasePage {
  constructor(page, path) {
    this.page = page;
    this.url = `https://crm.anhtester.com${path}`;
  }

  open() {
    this.page.goto(this.url);
  }

  getTitle() {
    return this.page.title();
  }
}

// ===== 3. Class trang đăng nhập: gom locator và thao tác của MỘT trang =====
class LoginPage extends BasePage {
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

// ===== 3b. Class trang Quên mật khẩu: chỉ viết phần riêng, KHÔNG sửa BasePage =====
class ForgotPasswordPage extends BasePage {
  constructor(page) {
    super(page, '/admin/authentication/forgot_password');
    this.emailLabel = 'Email Address';
    this.confirmButtonName = 'Confirm';
  }

  requestReset(email) {
    this.page.fill(this.emailLabel, email);
    this.page.click(this.confirmButtonName);
  }
}

// ===== 4. Hàm chạy test giả: in tên test rồi gọi callback =====
function fakeTest(name, testFn) {
  console.log(`▶ ${name}`);
  testFn({ page: fakePage });
}

// ===== 5. Test: chỉ gọi method của class trang, không còn locator nào ở đây =====
fakeTest('Mở trang đăng nhập Admin', ({ page }) => {
  const loginPage = new LoginPage(page);
  loginPage.open();

  const title = loginPage.getTitle();
  console.log(`  Tiêu đề: ${title}`);
  console.log(`  Kết quả: ${title === 'Perfex CRM | Anh Tester Demo - Login' ? 'PASS' : 'FAIL'}`);
});

fakeTest('Đăng nhập bằng tài khoản Admin', ({ page }) => {
  const loginPage = new LoginPage(page);
  loginPage.open();
  loginPage.login(process.env.ADMIN_EMAIL ?? 'admin@example.com', process.env.ADMIN_PASSWORD ?? '');
});

fakeTest('Yêu cầu đặt lại mật khẩu Admin', ({ page }) => {
  const forgotPasswordPage = new ForgotPasswordPage(page);
  forgotPasswordPage.open();
  forgotPasswordPage.requestReset(process.env.ADMIN_EMAIL ?? 'admin@example.com');
});
