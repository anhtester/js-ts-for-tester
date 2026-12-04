# Bài 4: Vòng lặp và mảng (Array)

Chạy từ thư mục gốc `js-ts-for-tester`: `node bai-04-vong-lap-mang/<tên-file>`

| Phần | File | Nội dung |
|---|---|---|
| 1 | `01`, `02` | `for`, `break`, `continue` |
| 2 | `03`, `04` | `while`, thử lại có giới hạn |
| 3 | `05`, `06` | Mảng, chỉ số, `push`, `pop` |
| 4 | `07`, `08`, `09` | `for...of`, `forEach`, `for...in` |
| 5 | `10`, `11` | `map`, `filter`, `find`, `includes`, `some`, `every` |
| 5 | `12` (**cố ý lỗi** ở vòng lặp cuối), `13`, `14`, `15` | Kiểu dữ liệu trong mảng: trộn kiểu, số lẫn chuỗi, mảng trong mảng, mảng mô tả một đối tượng |
| 6 | `crm-login-report.js` | Thực hành tổng hợp |
| 9 | `bt3-duyet-code.js` | Đề bài tập 3, **cố ý lỗi** |

## Thử thêm khi dạy

- `11`: chạy với `BROWSER=edge` để thấy dòng không hỗ trợ.

```powershell
$env:BROWSER = 'edge'
```

- `13`: thêm `'N/A'` vào cuối `statusCodes` để thấy `NaN`, rồi lọc bằng `Number.isNaN`.
- `crm-login-report.js`: đổi `i < validEmails.length` thành `<=` để thấy dòng `undefined`.

## Đáp án

Thư mục `dap-an/`.
