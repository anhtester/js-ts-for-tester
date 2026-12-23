function getData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve('Success'), 500);
  });
}

// Cách 1: .then() - truyền một callback để nhận kết quả
function cach1() {
  return getData().then((result) => {
    console.log('Cách 1:', result);
  });
}

// Cách 2: async/await - nhận kết quả vào biến như code thường
async function cach2() {
  const result = await getData();
  console.log('Cách 2:', result);
}

// Cách 3: async/await rồi return kết quả cho hàm khác dùng
async function getResult() {
  const result = await getData();
  return result;
}

async function main() {
  await cach1();
  await cach2();
  console.log('Cách 3:', await getResult());
}

main();
