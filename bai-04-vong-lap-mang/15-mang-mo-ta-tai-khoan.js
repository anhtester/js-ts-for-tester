// Thử nhét thông tin của MỘT tài khoản test vào mảng
const adminUser = ['admin@example.com', 'admin', true, 30000];

console.log(adminUser[0]);
console.log(adminUser[2]); // true nghĩa là gì? Phải nhớ vị trí 2 là "đang hoạt động"

// Thêm tên hiển thị vào đầu mảng: mọi vị trí phía sau lệch đi một ô
adminUser.unshift('Admin Anh Tester');
console.log(adminUser[0]);
console.log(adminUser[2]); // code cũ vẫn đọc vị trí 2, giờ ra giá trị khác
