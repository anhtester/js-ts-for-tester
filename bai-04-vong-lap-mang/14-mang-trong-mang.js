// Một bảng trên trang web: mỗi dòng là một mảng các ô, cả bảng là mảng các dòng
const rows = [
  ['An', 'an@example.com', 'Active'],
  ['Bình', 'binh@example.com', 'Inactive'],
  ['Chi', 'chi@example.com', 'Active'],
];

console.log(rows.length);   // số dòng
console.log(rows[1]);       // cả dòng thứ hai: một mảng
console.log(rows[1][0]);    // dòng thứ hai, ô đầu tiên
console.log(rows[1][2]);    // dòng thứ hai, ô thứ ba

// Duyệt từng dòng, trong mỗi dòng lấy ô theo chỉ số
for (const row of rows) {
  console.log(`${row[0]} - ${row[2]}`);
}

// Lọc các dòng có ô trạng thái là Active
const activeRows = rows.filter(row => row[2] === 'Active');
console.log(activeRows.length);
