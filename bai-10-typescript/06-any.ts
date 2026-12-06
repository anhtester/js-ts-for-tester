// any = "kiểu gì cũng được": TypeScript ngừng kiểm tra mọi thứ đi qua biến này
function getRole(user: any): string {
  return user.roel.toUpperCase();
}

console.log(getRole({ email: 'admin@example.com', role: 'admin' }));
