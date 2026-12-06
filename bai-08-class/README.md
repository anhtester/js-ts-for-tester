# Bài 8: Class, constructor và kế thừa (extends)

Chạy từ thư mục gốc `js-ts-for-tester`: `node bai-08-class/<tên-file>`

| Phần | File | Nội dung |
|---|---|---|
| 1 | `01` | Class là khuôn, object tạo bằng `new` |
| 2 | `02`, `03`, `04` (**cố ý lỗi**: quên `this.`), `05` (**cố ý lỗi**: quên `new`) | `constructor`, `this`, method |
| 3 | `06`, `07`, `08` (**cố ý lỗi**: dùng `this` trước `super()`) | `extends`, `super(...)`, `super.method()` |
| 4 | `09`, `10` (**cố ý lỗi**: `SyntaxError`, cả file không chạy), `11` | Đóng gói (field riêng `#`), đa hình |
| 5 | `12`, `13` (**cố ý lỗi**: field đọc `this.page` trước constructor) | Class field |
| 6 | `crm-login-page.js` | Thực hành: `BasePage` + `LoginPage` chạy với trang giả, bước đầu của Page Object Model |
| 9 | `bt3-duyet-code.js` | Đề bài tập 3, **cố ý lỗi** (4 chỗ) |

## Thử thêm khi dạy

- `07`: xoá dòng `super.open();` để thấy trang không còn được mở mà không có lỗi nào.
- `09`, `crm-login-page.js`: đặt `ADMIN_PASSWORD` rồi chạy lại (`hasPassword()` ra `true`, log vẫn chỉ có `***`).

```powershell
$env:ADMIN_PASSWORD = 'gia-tri-gia-de-thu'
```

- `11`: thêm một class con nữa (ví dụ trang đăng nhập Project Manager) để thấy vòng lặp không cần `if`.

## Đáp án

Thư mục `dap-an/`. Bài tập 2 (`bt2-forgot-password-page.js`) là bản chép của `crm-login-page.js`, thêm `ForgotPasswordPage` và một `fakeTest`, không sửa `BasePage`.
