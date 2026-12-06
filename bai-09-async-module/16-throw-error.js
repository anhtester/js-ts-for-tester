const users = [
  { email: 'admin@example.com', role: 'admin' },
  { email: 'customer@example.com', role: 'customer' },
];

function getUser(role) {
  const user = users.find((item) => item.role === role);
  if (!user) {
    throw new Error(`Không có tài khoản vai trò "${role}" trong data test`);
  }
  return user;
}

// 1. Bắt lỗi và đọc thông báo
try {
  getUser('guest');
} catch (error) {
  console.log('message:', error.message);
}

// 2. SAI: ném một chuỗi thay vì new Error
try {
  throw 'Không có tài khoản';
} catch (error) {
  console.log('message:', error.message);
}

// 3. Không bắt: chương trình dừng tại đây
getUser('guest');
console.log('Dòng này không chạy tới');
