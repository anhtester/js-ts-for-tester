# Bài 5: Object và JSON

Chạy từ thư mục gốc `js-ts-for-tester`: `node bai-05-object-json/<tên-file>`
(các file đọc `users.json` dùng đường dẫn tính từ thư mục gốc, chạy từ thư mục khác sẽ lỗi).

| Phần | File | Nội dung |
|---|---|---|
| 1 | `01` đến `05` (`03`, `04` **cố ý lỗi** ở dòng cuối) | Object, `?.`, `??`, duyệt Object |
| 2 | `06`, `07`, `08`, `09`, `10` (`10` **cố ý lỗi** ở vòng lặp cuối) | Dữ liệu nhiều cấp: mảng Object, Object trong Object, mảng trong Object, mảng hay Object |
| 3 | `11`, `12`, `13`, `14` (`13`, `14` **cố ý lỗi**), `15`, `data/users.json` | JSON |
| 4 | `16`, `17`, `18` | Destructuring, `({ page })` |
| 5 | `19`, `20`, `21` | Spread, sao chép nông |
| 6 | `crm-test-data.js` | Thực hành tổng hợp |
| 9 | `bt2-duyet-code.js` | Đề bài tập 2, **cố ý lỗi** |

## Thử thêm khi dạy

- `09`: sau dòng `const customers`, `push` thêm một liên hệ vào `customers[1].contacts`; thêm `console.log(JSON.stringify(response, null, 2))` ở cuối để xem đủ mọi cấp.
- `20`: chạy với `ENV=dev`.
- `crm-test-data.js`: đổi `'admin'` ở bước 2 thành `'guest'` để thấy `TypeError`.

```powershell
$env:ENV = 'dev'
```

## Đáp án

Thư mục `dap-an/` (bài tập 1 có file `users.json` riêng, đã thêm `isActive`).
