import { buildUrl } from '../utils/url.ts';
import { delay } from '../utils/delay.ts';

export default class BasePage {
  protected readonly url: string;

  constructor(path: string) {
    this.url = buildUrl(path);
  }

  async open(): Promise<void> {
    await delay(100);
    console.log(`Mở trang ${this.url}`);
  }

  async getTitle(): Promise<string> {
    await delay(100);
    return 'Perfex CRM | Anh Tester Demo - Login';
  }
}
