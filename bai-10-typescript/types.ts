// Một tài khoản test
export type User = {
  email: string;
  role: string;
  loginPath: string;
};

// Dữ liệu điền vào form đăng nhập
export interface LoginData {
  readonly email: string;
  password: string;
}
