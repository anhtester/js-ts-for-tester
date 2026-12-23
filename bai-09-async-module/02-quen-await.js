// Giả lập một việc tốn thời gian. Chép nguyên, chưa cần hiểu bên trong
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getTitle() {
  await delay(500);
  return 'CRM - Anh Tester Demo - Login';
}

async function main() {
  const title1 = getTitle(); // SAI: quên await
  console.log('Quên await:', title1);

  const title2 = await getTitle(); // ĐÚNG
  console.log('Có await  :', title2);
}

main();
