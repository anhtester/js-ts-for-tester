# Bài 9: async/await, import/export và try...catch

Chạy từ thư mục gốc `js-ts-for-tester`: `node bai-09-async-module/<tên-file>`

File `package.json` trong thư mục này chỉ có `{ "type": "module" }`: mọi file `.js` ở đây là ES Modules (dùng được `import`/`export` và `await` ở ngoài cùng), các thư mục bài khác vẫn là CommonJS. Khi dạy, Phần 1 đến Phần 3 chạy trước khi tạo file này; tạo ở Phần 4 để học viên thấy lỗi `Cannot use import statement outside a module`.

| Phần | File | Nội dung |
|---|---|---|
| 1 | `01a` (chưa có `async`/`await`), `01b` (**cố ý sai**: quên `await`), `01c` (**cố ý lỗi**: quên `async`), `01d` (viết đúng), `01e` | Cùng một việc chạy 4 lần để so thứ tự in; ý nghĩa `async`/`await`; Promise giống mã đơn đặt đồ ăn; hàm thường và hàm `async` |
| 2 | `01f-kieu-promise.ts` (Node.js 24 chạy thẳng file `.ts`) | Áp dụng vào Playwright, chỗ nào cần `await`; đọc kiểu `Promise<...>`, không bắt buộc ghi |
| 3 | `02` (**cố ý sai**: quên `await`), `03` | Quên `await`; `for...of` thay cho `forEach` |
| 4 | `package.json`, `utils/url.js`, `utils/delay.js`, `pages/DashboardPage.js`, `04`, `05`, `06` (**cố ý lỗi**: thiếu đuôi `.js`), `07` (**cố ý lỗi**: nhầm `{ }`) | `export`/`import`; có chữ `default` thì import không cần `{ }` |
| 5 | `08`, `09` (**cố ý lỗi** ở dòng cuối), `10` (`fetch` tới trang không tồn tại), `11`, `12` (**cố ý lỗi** ở lần thử cuối) | `try...catch...finally`, `throw new Error()`, nuốt lỗi, thử lại |
| 6 | `pages/BasePage.js`, `pages/LoginPage.js`, `utils/checkLoginPage.js`, `crm-login-flow.js` | Thực hành tổng hợp (bước 1 gọi `fetch` thật tới CRM demo) |
| 9 | `bt2-duyet-code.js` | Đề bài tập 2, **cố ý lỗi** (6 chỗ) |

`10`, `crm-login-flow.js` cần mạng. CRM đổi tiêu đề trang thì sửa `EXPECTED_TITLE` trong `utils/url.js`. Không dùng `fetch` để gửi form đăng nhập hay mật khẩu lên CRM demo.

## Thử thêm khi dạy

- `01c`: khi chưa có `package.json` con thì báo `await is only valid in async functions...` (đúng như trong bài); đã có file đó rồi thì báo `Unexpected reserved word`. Cùng một lỗi quên `async`.
- `crm-login-flow.js`: chạy với `BASE_URL` sai để thấy nhánh FAIL và `finally`.

```powershell
$env:BASE_URL = 'https://crm-khong-ton-tai.invalid'
```

Xong thì xoá biến: `Remove-Item Env:BASE_URL`.

## Đáp án

Thư mục `dap-an/` (đường dẫn import trong đáp án bắt đầu bằng `../` vì nằm sâu hơn một cấp). Bài tập 1 có 2 file: bản `for...of` và bản `forEach` để so thứ tự in.
