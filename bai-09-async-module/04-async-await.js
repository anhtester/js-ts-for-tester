function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Hàm giả lập việc mở trang đăng nhập, mất 1 giây
async function openLoginPage() {
  console.log('Bắt đầu mở trang...');
  await delay(1000); // đợi Promise xong rồi mới chạy dòng dưới
  console.log('Trang đã mở');
  return 'Perfex CRM | Anh Tester Demo - Login';
}

async function main() {
  const title = await openLoginPage();
  console.log('Tiêu đề:', title);
}

main();
console.log('Dòng này viết sau lời gọi main()');
