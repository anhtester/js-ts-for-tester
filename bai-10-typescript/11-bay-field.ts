interface FakePage {
  getByRole(role: string, options: { name: string }): string;
}

const fakePage: FakePage = {
  getByRole: (role, options) => `locator ${role} "${options.name}"`,
};

class LoginPage {
  // Field đọc this.page ngay tại chỗ khai báo
  readonly loginButton = this.page.getByRole('button', { name: 'Login' });

  constructor(private readonly page: FakePage) {}
}

console.log(new LoginPage(fakePage).loginButton);
