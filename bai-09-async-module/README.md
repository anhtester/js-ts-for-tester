# Bài 9: async/await, import/export và try...catch

Chạy từ thư mục gốc `js-ts-for-tester`: `node bai-09-async-module/<tên-file>`

File `package.json` trong thư mục này chỉ có `{ "type": "module" }`: mọi file `.js` ở đây là ES Modules (dùng được `import`/`export` và `await` ở ngoài cùng), các thư mục bài khác vẫn là CommonJS. Khi dạy, Phần 1 đến Phần 3 chạy trước khi tạo file này; tạo ở Phần 4 để học viên thấy lỗi `Cannot use import statement outside a module`.

| Phần | File | Nội dung |
|---|---|---|
| 1 | `01`, `02` | `async`/`await` là gì, bất đồng bộ, Promise |
| 2 | `03` (`async` luôn trả về Promise), `04` (`await`; dòng cuối file thêm ở mục 3), `05` (**cố ý sai**: quên `await`), `06` (**cố ý lỗi**: `await` ngoài hàm `async`), `07` (ba cách viết: `.then`, `async`/`await`, `return` kết quả) | Từng từ khoá `async`, `await` |
| 3 | `08`, `09` (**cố ý sai**: `forEach` không chờ), `10` | `for...of`, `forEach`, `Promise.all` |
| 4 | `package.json`, `utils/url.js`, `utils/delay.js`, `pages/BasePage.js` (method `async`: `delay` rồi `console.log`), `11`, `12`, `13` (**cố ý lỗi**: thiếu đuôi `.js`), `14` (**cố ý lỗi**: nhầm `{ }`) | Named/default export và import |
| 5 | `15`, `16` (**cố ý lỗi** ở dòng cuối), `17` (gọi `fetch` thật: một địa chỉ đúng, một địa chỉ sai), `18`, `19` (**cố ý lỗi** ở lần thử cuối) | `try...catch...finally`, `throw new Error()`, nuốt lỗi, thử lại |
| 6 | `pages/LoginPage.js`, `utils/checkLoginPage.js`, `crm-login-flow.js` | Thực hành tổng hợp (bước 1 gọi `fetch` thật tới CRM demo) |
| 9 | `du-doan-thu-tu.js` | Khởi động: đoán thứ tự in trước khi chạy (đáp án C, A, E, B, D) |
| 9 | `bt2-duyet-code.js` | Đề bài tập 2, **cố ý lỗi** (6 chỗ) |

`17`, `crm-login-flow.js` cần mạng. CRM đổi tiêu đề trang thì sửa `EXPECTED_TITLE` trong `utils/url.js`. Không dùng `fetch` để gửi form đăng nhập hay mật khẩu lên CRM demo.

## Thử thêm khi dạy

- `06`: khi chưa có `package.json` của thư mục, thông báo là `await is only valid in async functions...`; có rồi thì là `Unexpected reserved word`.
- `crm-login-flow.js`: chạy với `BASE_URL` sai để thấy nhánh FAIL và `finally`.

```powershell
$env:BASE_URL = 'https://crm-khong-ton-tai.invalid'
```

Xong thì xoá biến: `Remove-Item Env:BASE_URL`.

## Đáp án

Thư mục `dap-an/` (đường dẫn import trong đáp án bắt đầu bằng `../` vì nằm sâu hơn một cấp). Bài tập 1 có 2 file: bản `for...of` và bản `forEach` để so thứ tự in.
