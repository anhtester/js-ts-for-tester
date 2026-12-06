function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function checkLogin(role) {
  await delay(500);
  return `${role}: OK`;
}

async function main() {
  // Tuần tự: xong việc này mới bắt đầu việc kia
  let start = Date.now();
  const a = await checkLogin('admin');
  const b = await checkLogin('project-manager');
  const c = await checkLogin('customer');
  console.log([a, b, c]);
  console.log(`Tuần tự  : khoảng ${Date.now() - start} ms`);

  // Song song: bắt đầu cả 3 việc, rồi đợi tất cả cùng xong
  start = Date.now();
  const results = await Promise.all([
    checkLogin('admin'),
    checkLogin('project-manager'),
    checkLogin('customer'),
  ]);
  console.log(results);
  console.log(`Song song: khoảng ${Date.now() - start} ms`);
}

main();
