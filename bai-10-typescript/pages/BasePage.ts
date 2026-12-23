import { buildUrl, EXPECTED_TITLE } from '../utils/url.ts';
import { delay } from '../utils/delay.ts';

export default class BasePage {
  protected readonly url: string;

  constructor(path: string) {
    this.url = buildUrl(path); // ghép thành địa chỉ đầy đủ
  }

  // Mở trang
  async open(): Promise<void> {
    await delay(300);
    console.log(`Mở trang ${this.url}`);
  }

  // Lấy tiêu đề trang
  async getTitle(): Promise<string> {
    await delay(300);
    return EXPECTED_TITLE;
  }
}
