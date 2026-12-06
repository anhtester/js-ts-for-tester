class TestAccount {
  #password;

  constructor(email) {
    this.email = email;
    this.#password = process.env.ADMIN_PASSWORD ?? '';
  }
}

const account = new TestAccount('admin@example.com');

// Sai: đọc field riêng từ bên ngoài class
console.log(account.#password);
