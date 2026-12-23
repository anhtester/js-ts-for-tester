// Có chữ async: hàm này luôn trả về một Promise
async function getNumber() {
  return 100;
}

// Gọi như hàm thường: nhận về tấm phiếu, chưa phải số 100
console.log('Gọi thẳng :', getNumber());

// Muốn lấy số 100 bên trong thì dùng .then()
getNumber().then((result) => {
  console.log('Qua .then :', result);
});
