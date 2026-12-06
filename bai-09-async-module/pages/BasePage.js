import { buildUrl } from '../utils/url.js';

// Default export: thứ chính của file, mỗi file chỉ có MỘT
export default class BasePage {
  constructor(page, path) {
    this.page = page;
    this.url = buildUrl(path);
  }

  async open() {
    await this.page.goto(this.url);
  }

  async getTitle() {
    return await this.page.title();
  }
}
