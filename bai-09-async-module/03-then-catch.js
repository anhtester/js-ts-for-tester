function nauMon(tenMon) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (tenMon === 'phở') {
        resolve(`${tenMon} đã xong`);            // thành công, kèm kết quả
      } else {
        reject(new Error(`Hết món ${tenMon}`));  // thất bại, kèm lỗi
      }
    }, 500);
  });
}

nauMon('phở')
  .then((ketQua) => console.log('then :', ketQua))
  .catch((error) => console.log('catch:', error.message));

nauMon('bún chả')
  .then((ketQua) => console.log('then :', ketQua))
  .catch((error) => console.log('catch:', error.message));
