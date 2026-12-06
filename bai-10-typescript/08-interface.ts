// interface cũng đặt tên cho hình dạng của một Object
interface LoginData {
  readonly email: string; // chỉ đọc: gán xong không được sửa
  password: string;
  rememberMe?: boolean;   // tuỳ chọn
}

const adminLogin: LoginData = {
  email: process.env.ADMIN_EMAIL ?? 'admin@example.com',
  password: process.env.ADMIN_PASSWORD ?? '',
};

function describeLogin(data: LoginData): string {
  const remember = data.rememberMe ? 'có' : 'không';
  return `Đăng nhập bằng ${data.email}, ghi nhớ: ${remember}`;
}

console.log(describeLogin(adminLogin));
console.log(describeLogin({ ...adminLogin, rememberMe: true }));

// ----- Dòng lỗi cố ý: xem lỗi xong thì xoá -----
adminLogin.email = 'khac@example.com';
describeLogin({ email: 'customer@example.com' });
