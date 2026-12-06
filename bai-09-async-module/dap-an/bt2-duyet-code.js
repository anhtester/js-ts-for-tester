// Sửa 1: đường dẫn import ghi đủ đuôi .js
import { buildUrl } from '../utils/url.js';
// Sửa 2: BasePage là default export nên import KHÔNG có { }
import BasePage from '../pages/BasePage.js';
import { delay } from '../utils/delay.js';

async function checkRole(role) {
  await delay(300);
  if (role === 'guest') {
    // Sửa 3: ném new Error thay vì ném chuỗi
    throw new Error('Vai trò không hợp lệ');
  }
  return `${role}: OK`;
}

console.log(typeof BasePage, buildUrl('/admin/authentication'));

// Sửa 4: có await trong vòng lặp thì dùng for...of, không dùng forEach
for (const role of ['admin', 'customer', 'guest']) {
  try {
    // Sửa 5: thêm await, nếu không result là Promise và catch không bắt được lỗi
    const result = await checkRole(role);
    console.log(result);
  } catch (error) {
    // Sửa 6: catch không để rỗng, in ra lý do
    console.log(`${role}: FAIL - ${error.message}`);
  }
}

console.log('Xong tất cả');
