// Giả lập một việc tốn thời gian. Chép nguyên, chưa cần hiểu bên trong
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const roles = ['admin', 'project-manager', 'customer'];

async function checkLogin(role) {
  await delay(500);
  console.log(`Kiểm xong ${role}`);
}

async function main() {
  for (const role of roles) {
    await checkLogin(role); // xong vai trò này mới sang vai trò sau
  }
  console.log('Xong tất cả');
}

main();
