type User = { email: string; role: string };

class LoginPage {
  // Field đọc this.user ngay tại chỗ khai báo
  readonly emailText = this.user.email;

  constructor(private readonly user: User) {}
}

console.log(new LoginPage({ email: 'admin@example.com', role: 'admin' }).emailText);
