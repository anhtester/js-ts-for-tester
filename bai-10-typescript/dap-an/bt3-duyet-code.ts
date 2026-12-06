type User = { email: string; role: string; loginPath: string };

// Sửa 1: bỏ any, mảng có kiểu User[]
const users: User[] = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
];

// Sửa 2: bỏ dấu !, kiểu trả về nói thật là có thể undefined
function findUser(role: string): User | undefined {
  return users.find((user) => user.role === role);
}

// Sửa 3: bỏ // @ts-ignore, gán đúng kiểu number
const timeout: number = 30000;
console.log(timeout + 1000);

// Sửa 4: bỏ ép kiểu as, khai báo đủ thuộc tính để TypeScript kiểm
const pmUser: User = {
  email: 'projectmanager@example.com',
  role: 'project-manager',
  loginPath: '/admin/authentication',
};
console.log(pmUser.email.toUpperCase());

const customer = findUser('customer');
console.log(customer?.loginPath ?? 'không có tài khoản customer');
