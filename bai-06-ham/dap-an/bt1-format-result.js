// Arrow function nhận một Object, lấy nhanh ngay ở tham số; durationMs mặc định 0
const formatResult = ({ name, status, durationMs = 0 }) => `${status} | ${name} | ${durationMs} ms`;

// formatter là callback: printAll gọi lại nó cho từng phần tử
function printAll(list, formatter) {
  for (const item of list) {
    console.log(formatter(item));
  }
}

const results = [
  { name: 'Mở trang đăng nhập Admin', status: 'PASS', durationMs: 1250 },
  { name: 'Đăng nhập sai mật khẩu', status: 'FAIL', durationMs: 980 },
  { name: 'Mở trang đăng nhập Customer', status: 'PASS' },
];

// Truyền tên hàm formatResult, KHÔNG viết formatResult()
printAll(results, formatResult);
