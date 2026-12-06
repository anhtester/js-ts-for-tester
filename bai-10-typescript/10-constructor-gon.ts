// Trang giả: chỉ cần đúng "hình dạng" mà class trang sẽ dùng
interface FakePage {
  goto(url: string): Promise<void>;
}

const fakePage: FakePage = {
  async goto(url) {
    console.log(`[fake] goto ${url}`);
  },
};

// Cách viết đầy đủ: khai báo thuộc tính, nhận tham số, gán
class LoginPageFull {
  private readonly page: FakePage;

  constructor(page: FakePage) {
    this.page = page;
  }

  async open(): Promise<void> {
    await this.page.goto('/admin/authentication');
  }
}

// Cách viết gọn: đặt private readonly ngay ở tham số, TypeScript tự khai báo và tự gán
class LoginPageShort {
  constructor(private readonly page: FakePage) {}

  async open(): Promise<void> {
    await this.page.goto('/admin/authentication');
  }
}

await new LoginPageFull(fakePage).open();
await new LoginPageShort(fakePage).open();
