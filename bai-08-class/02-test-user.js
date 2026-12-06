class TestUser {
  // constructor tự chạy mỗi lần gọi new TestUser(...)
  constructor(email, role, loginPath) {
    // this = object đang được tạo
    this.email = email;
    this.role = role;
    this.loginPath = loginPath;
    this.isLoggedIn = false; // giá trị mặc định, không cần truyền vào
  }
}

const admin = new TestUser('admin@example.com', 'admin', '/admin/authentication');
const pm = new TestUser('projectmanager@example.com', 'project-manager', '/admin/authentication');
const customer = new TestUser('customer@example.com', 'customer', '/authentication/login');

console.log(admin);
console.log(pm.role, '|', customer.loginPath);

// Mỗi object giữ dữ liệu RIÊNG: sửa admin, hai object kia không đổi
admin.isLoggedIn = true;
console.log(admin.isLoggedIn, pm.isLoggedIn, customer.isLoggedIn);
