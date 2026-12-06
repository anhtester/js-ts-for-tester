// Default import: KHÔNG có { }
import BasePage from './pages/BasePage.js';
// Named import: CÓ { }
import { fakePage } from './utils/fakePage.js';

const loginPage = new BasePage(fakePage, '/admin/authentication');

await loginPage.open();
const title = await loginPage.getTitle();
console.log('Tiêu đề:', title);
