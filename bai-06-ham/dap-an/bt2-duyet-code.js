const users = [
  { email: 'admin@example.com', role: 'admin' },
  { email: 'customer@example.com', role: 'customer' },
];

// Sửa 1: thân là một biểu thức thì bỏ { } để tự return
const getEmails = (list) => list.map((user) => user.email);
console.log(getEmails(users));

// Sửa 2: trả về Object phải bọc trong ngoặc tròn
const createResult = (status) => ({ status: status });
console.log(createResult('PASS'));

// Sửa 3: tham số mặc định đưa xuống cuối
function buildUrl(path, baseUrl = 'https://crm.anhtester.com') {
  return `${baseUrl}${path}`;
}
console.log(buildUrl('/admin/authentication'));

function getRole() {
  return users[0].role;
}
// Sửa 4: thêm () để GỌI hàm
console.log(getRole());

function done() {
  console.log('xong');
}
// Sửa 5: truyền tên hàm làm callback, không gọi done()
setTimeout(done, 100);
