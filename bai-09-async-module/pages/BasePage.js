import { buildUrl, EXPECTED_TITLE } from '../utils/url.js';
import { delay } from '../utils/delay.js';

// Default export: thứ chính của file, mỗi file chỉ có MỘT
export default class BasePage {
  constructor(path) {
    this.url = buildUrl(path);
  }

  // Mở trang tốn thời gian: delay 0,3 giây thay cho thời gian chờ trình duyệt
  async open() {
    await delay(300);
    console.log(`Mở trang ${this.url}`);
  }

  async getTitle() {
    await delay(300);
    return EXPECTED_TITLE;
  }
}
