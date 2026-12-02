// Điểm danh lớp có 5 bạn: cùng một việc, làm 5 lần
// i++ nghĩa là tăng i lên 1 đơn vị sau mỗi lần lặp
// i+=2 nghĩa là tăng i lên 2 đơn vị sau mỗi lần lặp
// i <= 10 cho đến khi bằng 10 luôn
// i < 10 bé hơn 10 nghĩa là chạy đến 9 rồi dừng

for (let i = 1; i <= 10; i+=2) {
  console.log(`Điểm danh bạn số ` + i);
  //Chờ đợi phần tử đến khi xuất hiện ổn định
  //Kiểm tra số chẵn
  //In ra 1 mảng danh sách Customers
}
console.log("\n => Điểm danh xong");


for(let i = 0; i <= 20; i++ ){
  //Kiểm tra số chẵn
  if (i % 2 === 0) {
    console.log(`Số chẵn: ` + i);
  }
}