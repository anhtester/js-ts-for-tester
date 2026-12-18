class LoginPage {
  // Bản 1: chỉ truyền email, mật khẩu lấy từ biến môi trường
  login(email) {
    console.log(`Đăng nhập bằng ${email}, mật khẩu lấy từ biến môi trường`);
  }

  // Bản 2: truyền cả mật khẩu. Thực ra method này ĐÈ MẤT bản 1 ở trên
  login(email, password) {
    if (password === undefined) {
      console.log('Thiếu mật khẩu, không đăng nhập');
      return;
    }
    console.log(`Đăng nhập bằng ${email} và mật khẩu truyền vào`);
  }
}

const loginPage = new LoginPage();
loginPage.login('admin@example.com');
loginPage.login('admin@example.com', 'gia-tri-gia-de-thu');
