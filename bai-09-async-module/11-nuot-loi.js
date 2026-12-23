import { EXPECTED_TITLE } from './utils/url.js';

// Trình chạy test giả: hàm test KHÔNG ném lỗi thì PASS, ném lỗi thì FAIL
async function fakeTest(name, testFn) {
  try {
    await testFn();
    console.log(`PASS  ${name}`);
  } catch (error) {
    console.log(`FAIL  ${name}`);
    console.log(`      ${error.message}`);
  }
}

function checkTitle(actualTitle) {
  if (actualTitle !== EXPECTED_TITLE) {
    throw new Error(`Tiêu đề sai: mong đợi "${EXPECTED_TITLE}", thực tế "${actualTitle}"`);
  }
}

// Trang đang hỏng: tiêu đề thực tế là "404 Not Found"
await fakeTest('1. catch rỗng - nuốt lỗi', async () => {
  try {
    checkTitle('404 Not Found');
  } catch (error) {}
});

await fakeTest('2. catch chỉ console.log - vẫn nuốt lỗi', async () => {
  try {
    checkTitle('404 Not Found');
  } catch (error) {
    console.log('      Có lỗi nhưng bỏ qua');
  }
});

await fakeTest('3. không try...catch - để lỗi ném ra', async () => {
  checkTitle('404 Not Found');
});

await fakeTest('4. ghi thêm log rồi ném lại', async () => {
  try {
    checkTitle('404 Not Found');
  } catch (error) {
    console.log('      LOG: lỗi ở bước kiểm tiêu đề trang đăng nhập');
    throw error;
  }
});
