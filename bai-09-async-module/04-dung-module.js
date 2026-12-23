// Named import: tên trong { } phải đúng tên đã export, đường dẫn có đuôi .js
import { BASE_URL, buildUrl } from './utils/url.js';
import { delay } from './utils/delay.js';

console.log(BASE_URL);
console.log(buildUrl('/admin/authentication'));

// File là module nên dùng được await ở ngoài cùng, không cần bọc trong hàm async
await delay(500);
console.log('Đã đợi xong 0,5 giây');
