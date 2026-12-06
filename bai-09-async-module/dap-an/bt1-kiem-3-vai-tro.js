import BasePage from '../pages/BasePage.js';
import { fakePage } from '../utils/fakePage.js';

const users = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];

// for...of: xong tài khoản này mới sang tài khoản sau
for (const user of users) {
  const page = new BasePage(fakePage, user.loginPath);
  await page.open();
  const title = await page.getTitle();
  console.log(`${user.role}: ${title}`);
}
console.log('Xong tất cả');
