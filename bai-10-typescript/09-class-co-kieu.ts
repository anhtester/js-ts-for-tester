class LoginPage {
  // Thuộc tính phải khai báo kèm kiểu trước khi dùng
  readonly path: string = '/admin/authentication'; // chỉ đọc
  public lastEmail: string = '';                   // public (mặc định): bên ngoài đọc, sửa được
  private attempts: number = 0;                    // private: chỉ dùng bên trong class

  login(email: string): void {
    this.attempts += 1;
    this.lastEmail = email;
    console.log(`Lần ${this.attempts}: đăng nhập ${email} tại ${this.path}`);
  }

  getAttempts(): number {
    return this.attempts;
  }
}

const loginPage = new LoginPage();
loginPage.login('admin@example.com');
loginPage.login('projectmanager@example.com');
console.log(loginPage.lastEmail, loginPage.getAttempts());

// ----- Dòng lỗi cố ý: xem lỗi xong thì xoá -----
loginPage.attempts = 99;
loginPage.path = '/authentication/login';
console.log(loginPage.getAttempts(), loginPage.path);
