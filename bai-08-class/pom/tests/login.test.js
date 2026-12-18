// ../ = lùi ra thư mục pom/, rồi đi vào pages/
import { LoginPage } from '../pages/LoginPage.js';

const loginPage = new LoginPage();
loginPage.open();
loginPage.login('admin@example.com');
