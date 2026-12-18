// Lấy class LoginPage từ file LoginPage.js nằm cùng thư mục
import { LoginPage } from './LoginPage.js';

const loginPage = new LoginPage();
loginPage.open();
loginPage.login();
