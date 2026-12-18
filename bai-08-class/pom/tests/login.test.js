// ../ = lùi ra thư mục pom/, rồi đi vào pages/
import { LoginPage } from '../pages/LoginPage.js';
import { fakePage } from '../fake-page.js';

const loginPage = new LoginPage(fakePage);
loginPage.open();
console.log(`  Tiêu đề: ${loginPage.getTitle()}`);
loginPage.login(process.env.ADMIN_EMAIL ?? 'admin@example.com', process.env.ADMIN_PASSWORD ?? '');
