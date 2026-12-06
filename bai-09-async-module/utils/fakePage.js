import { delay } from './delay.js';
import { EXPECTED_TITLE } from './url.js';

// Trang giả: mỗi thao tác mất 0,3 giây và trả về Promise, giống page của Playwright
export const fakePage = {
  async goto(url) {
    await delay(300);
    console.log(`[fakePage] mở ${url}`);
  },
  async fill(label, value) {
    await delay(300);
    const shown = label === 'Password' ? '***' : value;
    console.log(`[fakePage] điền ô "${label}": ${shown}`);
  },
  async click(name) {
    await delay(300);
    console.log(`[fakePage] bấm nút "${name}"`);
  },
  async title() {
    await delay(300);
    return EXPECTED_TITLE;
  },
};
