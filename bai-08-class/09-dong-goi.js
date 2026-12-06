class TestAccount {
  // Field riêng: tên bắt đầu bằng #, phải khai báo ở đầu class
  #password;

  constructor(email) {
    this.email = email;
    this.#password = process.env.ADMIN_PASSWORD ?? '';
  }

  // Bên ngoài chỉ hỏi được "đã có mật khẩu chưa", không đọc được giá trị
  hasPassword() {
    return this.#password !== '';
  }
}

const account = new TestAccount('admin@example.com');

console.log(account);
console.log(account.hasPassword());
console.log(account.password);
