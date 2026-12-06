import { buildUrl } from '../utils/url.ts';

interface User {
  email: string;
  role: string;
  loginPath: string;
  isActive?: boolean;
}

const users: User[] = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication', isActive: true },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];

function findByRole(role: string): User | undefined {
  return users.find((user) => user.role === role);
}

for (const user of users) {
  console.log(`${user.role}: ${buildUrl(user.loginPath)}`);
}

// find có thể không thấy: kiểm trước khi đọc loginPath
const guest = findByRole('guest');
console.log(guest ? buildUrl(guest.loginPath) : 'không có tài khoản guest');
