// Công thức pha cà phê: viết MỘT lần, pha bao nhiêu ly cũng được
function phaCaPhe(loai, soThiaDuong) {
  const ly = `1 ly ${loai}, ${soThiaDuong} thìa đường`;
  return ly; // ly cà phê làm ra = giá trị trả về
}

// Gọi hàm: mỗi lần một nguyên liệu khác
const lyCuaAn = phaCaPhe('cà phê sữa', 2);
const lyCuaBinh = phaCaPhe('cà phê đen', 0);

console.log(lyCuaAn);
console.log(lyCuaBinh);
