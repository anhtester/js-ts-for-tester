// Hàm giả, mô phỏng hàm test() của Playwright
function fakeTest(name, fn) {
  console.log(`▶ ${name}`);

  // "Playwright" chuẩn bị sẵn một Object...
  const fixtures = {
    page: {
      goto: (url) => console.log(`  (giả) mở trang ${url}`),
    },
    browserName: 'chromium',
  };

  // ...rồi GỌI LẠI hàm của bạn, đưa Object đó vào
  fn(fixtures);
  console.log(`✔ xong: ${name}`);
}

fakeTest('mở trang đăng nhập', ({ page }) => {
  page.goto('https://crm.anhtester.com/admin/authentication');
});

fakeTest('in tên trình duyệt', ({ browserName }) => {
  console.log(`  đang chạy trên ${browserName}`);
});
