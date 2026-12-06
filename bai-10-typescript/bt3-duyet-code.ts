type User = { email: string; role: string; loginPath: string };

const users: any = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
];

function findUser(role: string): User {
  return users.find((user: any) => user.role === role)!;
}

// @ts-ignore
const timeout: number = '30000';
console.log(timeout + 1000);

const pmUser = {} as User;
console.log(pmUser.email.toUpperCase());

const customer = findUser('customer');
console.log(customer.loginPath);
