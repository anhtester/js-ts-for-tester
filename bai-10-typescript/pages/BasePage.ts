import type { FakePage } from '../types.ts';
import { buildUrl } from '../utils/url.ts';

export default class BasePage {
  protected readonly page: FakePage;
  protected readonly path: string;

  constructor(page: FakePage, path: string) {
    this.page = page;
    this.path = path;
  }

  async open(): Promise<void> {
    await this.page.goto(buildUrl(this.path));
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }
}
