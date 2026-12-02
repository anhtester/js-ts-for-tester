// Chạy lần lượt 5 test case, đánh số từ 1 đến 5
for (let testNumber = 1; testNumber <= 5; testNumber++) {
  if (testNumber === 2) {
    console.log(`TC${testNumber}: đang tạm tắt, bỏ qua`);
    continue; // nhảy sang lượt kế tiếp của vòng lặp for, bỏ qua các câu lệnh phía dưới
  }
  if (testNumber === 3) {
    console.log(`TC${testNumber}: trang đăng nhập không mở được, dừng chạy`);
    break; // thoát hẳn vòng lặp  
  }
  console.log(`TC${testNumber}: PASS`);
}

console.log("Kết thúc");

let check = false;

for (let i = 1; i <= 10; i++) {
  //Chờ đợi phần tử đến khi xuất hiện ổn định
  console.log(`Chờ đợi giây thứ ` + i);

  if (i === 6) {
    //console.log(`Đã tìm thấy phần tử, dừng chờ đợi`);
    check = true;
    break; // thoát hẳn vòng lặp
  }
}

if(check === true){
  console.log(`==> Đã tìm thấy phần tử, dừng chờ đợi`);
}else{
  console.log(`XXX Không tìm thấy phần tử, dừng chờ đợi`);
}
