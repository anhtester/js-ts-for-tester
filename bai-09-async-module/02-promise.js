// delay(ms) trả về một Promise: sau ms mili giây thì hoàn thành
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const phieuCho = delay(1000);
console.log('Vừa gọi xong :', phieuCho);

setTimeout(() => {
  console.log('Sau 1,5 giây :', phieuCho);
}, 1500);
