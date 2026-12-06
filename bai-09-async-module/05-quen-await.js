function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const expectedTitle = 'Perfex CRM | Anh Tester Demo - Login';

async function getTitle() {
  await delay(500);
  return 'Perfex CRM | Anh Tester Demo - Login';
}

async function main() {
  // SAI: quên await, title1 là tấm phiếu chờ chứ chưa phải tiêu đề
  const title1 = getTitle();
  console.log('Quên await:', title1);
  console.log('So sánh   :', title1 === expectedTitle);

  // ĐÚNG: có await, title2 là chuỗi tiêu đề
  const title2 = await getTitle();
  console.log('Có await  :', title2);
  console.log('So sánh   :', title2 === expectedTitle);
}

main();
