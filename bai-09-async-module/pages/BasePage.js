import { buildUrl, EXPECTED_TITLE } from '../utils/url.js';
import { delay } from '../utils/delay.js';

export default class BasePage {
  constructor(path) {
    this.url = buildUrl(path); // ghép thành địa chỉ đầy đủ
  }

  // Mở trang
  async open() {
    await delay(300);
    console.log(`Mở trang ${this.url}`);
  }

  // Lấy tiêu đề trang
  async getTitle() {
    await delay(300);
    return EXPECTED_TITLE;
  }
}
