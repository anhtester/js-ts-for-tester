// Hàm thường: gọi là có kết quả ngay
function sum(a, b) {
  return a + b;
}

// Hàm async: kết quả luôn được gói trong Promise
async function getNumber() {
  return 100;
}

async function main() {
  console.log('Hàm thường           :', sum(10, 20));
  console.log('Hàm async, quên await:', getNumber());
  console.log('Hàm async, có await  :', await getNumber());
}

main();
