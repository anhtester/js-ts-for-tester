const users = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];

// Hàm nhận MỘT HÀM KHÁC (callback), rồi gọi lại nó cho từng user
function chayVoiMoiUser(danhSach, callback) {
  for (const user of danhSach) {
    callback(user);
  }
}

// Cách 1: truyền một hàm có tên. Viết inEmail, KHÔNG viết inEmail()
function inEmail(user) {
  console.log('Email:', user.email);
}
chayVoiMoiUser(users, inEmail);

// Cách 2: viết thẳng một arrow function vào chỗ tham số
chayVoiMoiUser(users, (user) => {
  console.log(`[${user.role}] ${user.loginPath}`);
});

// map, find của mảng cũng nhận callback y như vậy
const roles = users.map((user) => user.role);
console.log(roles);

const findUserByRole = (list, role) => list.find((user) => user.role === role);
console.log(findUserByRole(users, 'customer').email);
console.log(findUserByRole(users, 'guest'));

// Sai: baoXong() là GỌI hàm ngay, rồi truyền KẾT QUẢ của nó (undefined) vào
function baoXong() {
  console.log('Đã xử lý xong');
}
chayVoiMoiUser(users, baoXong());
