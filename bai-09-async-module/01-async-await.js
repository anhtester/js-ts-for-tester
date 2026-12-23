// Giả lập một việc tốn thời gian. Chép nguyên, chưa cần hiểu bên trong
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log('1. Mở trang đăng nhập');
  await delay(1000); // chờ 1 giây cho trang mở xong

  console.log('2. Điền email');
  await delay(1000); // chờ 1 giây cho điền xong

  console.log('3. Bấm nút Login');
}

main();
