// Cách viết đầy đủ: khai báo thuộc tính, nhận tham số, gán
class LoginPageFull {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  open(): void {
    console.log(`Mở trang ${this.baseUrl}/admin/authentication`);
  }
}

// Cách viết gọn: đặt private readonly ngay ở tham số, TypeScript tự khai báo và tự gán
class LoginPageShort {
  constructor(private readonly baseUrl: string) {}

  open(): void {
    console.log(`Mở trang ${this.baseUrl}/admin/authentication`);
  }
}

new LoginPageFull('https://crm.anhtester.com').open();
new LoginPageShort('https://crm.anhtester.com').open();
