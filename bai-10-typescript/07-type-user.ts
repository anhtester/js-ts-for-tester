// Đặt tên User cho hình dạng của một tài khoản test
type User = {
  email: string;
  role: string;
  loginPath: string;
};

const users: User[] = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];

// Dùng lại tên kiểu ở tham số của hàm
function describeUser(user: User): string {
  return `${user.role} -> ${user.email}`;
}

for (const user of users) {
  console.log(describeUser(user));
}

// find có thể không thấy: kiểu của customer là User | undefined
const customer = users.find((user) => user.role === 'customer');
console.log(customer?.loginPath ?? 'không có tài khoản customer');

// ----- Dòng lỗi cố ý: xem lỗi xong thì xoá -----
users.push({ email: 'guest@example.com', role: 'guest' });
console.log(customer.loginPath);
