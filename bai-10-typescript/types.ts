// Trang giả: đúng các method mà class trang sẽ gọi, method nào cũng trả về Promise
export interface FakePage {
  goto(url: string): Promise<void>;
  fill(label: string, value: string): Promise<void>;
  click(name: string): Promise<void>;
  title(): Promise<string>;
}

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
