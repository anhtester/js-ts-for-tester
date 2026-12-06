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
  for (const user of users) {
    await checkLogin(user); // xong tài khoản này mới sang tài khoản sau
  }
  console.log('Xong tất cả');
}

main();
