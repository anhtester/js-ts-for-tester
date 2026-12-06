function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const users = [
  { email: 'admin@example.com', role: 'admin' },
  { email: 'projectmanager@example.com', role: 'project-manager' },
  { email: 'customer@example.com', role: 'customer' },
];

// Giả lập kiểm tra đăng nhập cho một tài khoản, mất 0,5 giây
async function checkLogin(user) {
  console.log(`Bắt đầu kiểm ${user.role}`);
  await delay(500);
  console.log(`   Kiểm xong ${user.role}`);
}

async function main() {
  // SAI: forEach gọi 3 hàm async rồi đi tiếp, không chờ hàm nào
  users.forEach(async (user) => {
    await checkLogin(user);
  });
  console.log('Xong tất cả');
}

main();
