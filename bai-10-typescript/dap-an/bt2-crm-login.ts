import LoginPage from './bt2-LoginPage.ts';
import { createFakePage } from '../utils/fake-page.ts';
import type { LoginData } from './bt2-types.ts';

const loginData: LoginData = {
  email: process.env.ADMIN_EMAIL ?? 'admin@example.com',
  password: process.env.ADMIN_PASSWORD ?? '',
};

const loginPage = new LoginPage(createFakePage());

console.log('--- Không ghi nhớ đăng nhập ---');
await loginPage.open();
await loginPage.login(loginData);

console.log('--- Có ghi nhớ đăng nhập ---');
await loginPage.open();
await loginPage.login({ ...loginData, rememberMe: true });
