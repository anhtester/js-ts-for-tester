// Hàm trả về một Promise: 2 giây sau mới có kết quả
function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Lấy dữ liệu thành công');
    }, 2000);
  });
}

async function main() {
  console.log('Bắt đầu');

  const result = await getData(); // chờ 2 giây ở đây

  console.log(result);
  console.log('Kết thúc');
}

main();
console.log('Dòng này viết sau lời gọi main()');
