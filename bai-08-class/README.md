# Bài 8: Class, constructor và kế thừa (extends)

Chạy từ thư mục gốc `js-ts-for-tester`: `node bai-08-class/<tên-file>`

| Phần | File | Nội dung |
|---|---|---|
| 1 | `01` | Class là khuôn, object tạo bằng `new` |
| 2 | `02`, `03`, `04` (**cố ý lỗi**: quên `this.`), `05` (**cố ý lỗi**: quên `new`) | `constructor`, `this`, method |
| 2 | `export-import/` (chạy `node bai-08-class/export-import/main.js`) | Gọi class từ file khác: `export class` + `import { LoginPage } from './LoginPage.js'`; class tối giản, method chỉ `console.log`; `package.json` là `{"type": "module"}` cho riêng thư mục này |
| 3 | `06`, `07`, `08` (**cố ý lỗi**: dùng `this` trước `super()`) | `extends`, `super(...)`, `super.method()` |
| 4 | `09`, `10` (**cố ý lỗi**: `SyntaxError`, cả file không chạy), `11`, `12`, `13` (**cố ý sai**: hai method trùng tên, không báo lỗi), `14` | Đóng gói (field riêng `#`, getter/setter), đa hình, không có overload → tham số mặc định |
| 5 | `15`, `16` (**cố ý lỗi**: field đọc `this.user` trước khi constructor gán) | Class field |
| 6 | `crm-login-page.js` | Thực hành: `BasePage` + `LoginPage`, method chỉ `console.log` việc sẽ làm, bước đầu của Page Object Model |
| 6 | `pom/` (chạy `node bai-08-class/pom/tests/login.test.js`) | Mỗi class một file: `export class` + `import { ... } from '...js'`; `pom/package.json` là `{"type": "module"}` cho riêng thư mục này |
| 9 | `bt3-duyet-code.js` | Đề bài tập 3, **cố ý lỗi** (4 chỗ) |

## Thử thêm khi dạy

- `07`: xoá dòng `super.open();` để thấy trang không còn được mở mà không có lỗi nào.
- `09`: đặt `ADMIN_PASSWORD` rồi chạy lại (`hasPassword()` ra `true`, log vẫn chỉ có `***`).

```powershell
$env:ADMIN_PASSWORD = 'gia-tri-gia-de-thu'
```

- `12`: thêm một class con nữa (ví dụ trang đăng nhập Project Manager) để thấy vòng lặp không cần `if`.

- `export-import/`: xoá chữ `export` ở `LoginPage.js` để thấy lỗi `does not provide an export named 'LoginPage'`.
- `pom/`: xoá chữ `export` ở `pages/LoginPage.js` để thấy lỗi `does not provide an export named 'LoginPage'`; xoá `pom/package.json` để thấy lỗi `Cannot use import statement outside a module`.
- Đoạn Playwright "chỉ để đọc" ở Phần 4 (ClientNavbar, `expectLoaded()`) lấy từ project chương Page Object Model, đã chạy thật bản TypeScript trên trang công khai CRM (18/12/2026).

## Đáp án

Thư mục `dap-an/`. Bài tập 2 (`bt2-forgot-password-page.js`) là bản chép của `crm-login-page.js`, thêm `ForgotPasswordPage` và một `fakeTest`, không sửa `BasePage`.
