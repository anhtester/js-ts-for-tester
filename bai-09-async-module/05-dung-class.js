// Default import: KHÔNG có { }
import BasePage from './pages/BasePage.js';

const loginPage = new BasePage('/admin/authentication');

await loginPage.open();
const title = await loginPage.getTitle();
console.log('Tiêu đề:', title);
