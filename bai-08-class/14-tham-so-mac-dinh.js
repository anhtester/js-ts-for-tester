class LoginPage {
  // MỘT method: không truyền password thì tham số mặc định lấy từ biến môi trường
  login(email, password = process.env.ADMIN_PASSWORD ?? '') {
    if (password === '') {
      console.log(`${email}: chưa có mật khẩu (chưa đặt ADMIN_PASSWORD)`);
      return;
    }
    console.log(`Đăng nhập bằng ${email}, mật khẩu đã có`);
  }
}

const loginPage = new LoginPage();
loginPage.login('admin@example.com');
loginPage.login('admin@example.com', 'gia-tri-gia-de-thu');
