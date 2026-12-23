// Giả lập một việc tốn thời gian. Chép nguyên, chưa cần hiểu bên trong
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function openPage() {
  await delay(1000); // chờ 1 giây cho trang mở
  console.log('1. Trang đã mở xong');
}

async function main() {
  await openPage(); // ĐÚNG: chờ mở trang xong mới chạy dòng dưới
  console.log('2. Điền email');
  console.log('3. Bấm nút Login');
}

main();
