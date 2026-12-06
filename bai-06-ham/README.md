# Bài 6: Hàm, arrow function và callback

Chạy từ thư mục gốc `js-ts-for-tester`: `node bai-06-ham/<tên-file>`
(`crm-login-helpers.js` đọc `bai-05-object-json/data/users.json` theo đường dẫn tính từ thư mục gốc).

| Phần | File | Nội dung |
|---|---|---|
| 1 | `01`, `02`, `03` | Khai báo, gọi hàm, `return` (in ra khác trả về) |
| 2 | `04` (dòng cuối **cố ý sai**, ra `undefined`), `05` | Tham số mặc định, tham số là Object |
| 3 | `06` (**cố ý lỗi** ở dòng cuối), `07` | Phạm vi biến, vì sao tránh biến toàn cục |
| 4 | `08`, `09` (dòng cuối của `08` và dòng đầu của `09` **cố ý sai**) | Arrow function, trả về Object phải bọc `( )` |
| 5 | `10` (**cố ý lỗi** ở dòng cuối), `11`, `12` | Callback, `setTimeout`, mô phỏng hàm `test()` của Playwright |
| 6 | `crm-login-helpers.js` | Thực hành tổng hợp |
| 9 | `bt2-duyet-code.js` | Đề bài tập 2, **cố ý lỗi** (5 chỗ) |

## Thử thêm khi dạy

- `05`, `crm-login-helpers.js`: đặt biến `ADMIN_PASSWORD` rồi chạy lại để thấy `***` thay cho `CHƯA ĐẶT`.

```powershell
$env:ADMIN_PASSWORD = 'gia-tri-gia-de-thu'
```

- `crm-login-helpers.js`: thêm `'guest'` vào mảng vai trò ở vòng `for...of` cuối để thấy dòng `status: 'FAIL'`.

## Đáp án

Thư mục `dap-an/`.
