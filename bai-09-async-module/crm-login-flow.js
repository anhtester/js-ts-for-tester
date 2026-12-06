import LoginPage from './pages/LoginPage.js';
import { fakePage } from './utils/fakePage.js';
import { buildUrl, EXPECTED_TITLE } from './utils/url.js';
import { checkLoginPage } from './utils/checkLoginPage.js';

const loginUrl = buildUrl('/admin/authentication');

try {
  console.log('===== 1. Kiểm trang đăng nhập bằng fetch thật =====');
  const result = await checkLoginPage(loginUrl, EXPECTED_TITLE);
  console.log(result);

  console.log('===== 2. Chạy luồng đăng nhập với fakePage =====');
  const loginPage = new LoginPage(fakePage);
  await loginPage.open();
  await loginPage.login(process.env.ADMIN_EMAIL ?? 'admin@example.com');
  console.log('Tiêu đề:', await loginPage.getTitle());

  console.log('KẾT QUẢ: PASS');
} catch (error) {
  console.log('KẾT QUẢ: FAIL');
  console.log('Lý do  :', error.message);
  process.exitCode = 1; // báo cho terminal và CI biết lần chạy này thất bại
} finally {
  console.log('===== 3. Dọn dẹp (finally) =====');
}
