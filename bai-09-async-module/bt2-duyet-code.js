import { buildUrl } from './utils/url';
import { BasePage } from './pages/BasePage.js';
import { delay } from './utils/delay.js';

async function checkRole(role) {
  await delay(300);
  if (role === 'guest') {
    throw 'Vai trò không hợp lệ';
  }
  return `${role}: OK`;
}

console.log(typeof BasePage, buildUrl('/admin/authentication'));

['admin', 'customer', 'guest'].forEach(async (role) => {
  try {
    const result = checkRole(role);
    console.log(result);
  } catch (error) {}
});

console.log('Xong tất cả');
