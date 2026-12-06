console.log('1. Bắt đầu');

// Hẹn: 1000 mili giây nữa thì gọi lại hàm này
setTimeout(() => {
  console.log('3. Đã chờ xong 1 giây');
}, 1000);

console.log('2. Dòng này chạy ngay, không chờ');
