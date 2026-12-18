// export trước class: cho phép file khác lấy class này
export class BasePage {
  constructor(page, path) {
    this.page = page;
    this.url = `https://crm.anhtester.com${path}`;
  }

  open() {
    this.page.goto(this.url);
  }

  getTitle() {
    return this.page.title();
  }
}
