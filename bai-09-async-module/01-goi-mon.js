console.log('1. Gọi món ở quầy, nhận phiếu chờ');

// Bếp cần 2 giây để làm món. JavaScript KHÔNG đứng chờ ở dòng này
setTimeout(() => {
  console.log('3. Món ra sau 2 giây');
}, 2000);

console.log('2. Về bàn ngồi, làm việc khác');
