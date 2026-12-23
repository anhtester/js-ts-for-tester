import { delay } from './utils/delay.js';

// Bước giả không ổn định: 2 lần đầu lỗi, lần thứ 3 mới thành công
let callCount = 0;
async function unstableStep() {
  callCount++;
  await delay(300);
  if (callCount < 3) {
    throw new Error(`Máy chủ bận (lần gọi ${callCount})`);
  }
  return 'Mở trang thành công';
}

async function retry(stepFn, maxAttempts) {
  let attempt = 1;
  while (attempt <= maxAttempts) {
    try {
      return await stepFn();
    } catch (error) {
      console.log(`Lần ${attempt} lỗi: ${error.message}`);
      if (attempt === maxAttempts) {
        throw new Error(`Thất bại sau ${maxAttempts} lần thử: ${error.message}`);
      }
      attempt++;
    }
  }
}

console.log(await retry(unstableStep, 5));

callCount = 0;
console.log('--- Chỉ cho thử tối đa 2 lần ---');
console.log(await retry(unstableStep, 2));
