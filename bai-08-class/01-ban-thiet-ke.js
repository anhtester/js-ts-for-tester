// Bản thiết kế: viết MỘT lần
class Nha {
  constructor(chuNha, soPhong) {
    this.chuNha = chuNha;
    this.soPhong = soPhong;
  }

  moTa() {
    console.log(`Nhà của ${this.chuNha} có ${this.soPhong} phòng`);
  }
}

// Căn nhà thật: xây NHIỀU lần từ cùng một bản thiết kế
const nhaAn = new Nha('An', 3);
const nhaBinh = new Nha('Bình', 5);

nhaAn.moTa();
nhaBinh.moTa();
console.log(nhaAn);
