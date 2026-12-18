# Bài 10: Kiểu dữ liệu, type, interface và class trong TypeScript

Cần cài một lần ở thư mục gốc (đã có trong `devDependencies` của `package.json`, nên `npm install` là đủ):

```bash
npm install -D typescript @types/node
```

Kiểm tra kiểu cho cả thư mục (cấu hình ở `tsconfig.json` của thư mục gốc, `include` chỉ có `bai-10-typescript`):

```bash
npx tsc --noEmit
```

Chạy từng file: `node bai-10-typescript/<tên-file>` (Node.js 24 chạy thẳng `.ts`, chỉ xoá kiểu, **không** kiểm tra kiểu).
File `package.json` trong thư mục chỉ có `{ "type": "module" }` để dùng `import`/`export`.

| Phần | File | Nội dung |
|---|---|---|
| 2 | `01-loi-luc-chay.js`, `02-loi-truoc-khi-chay.ts` (**cố ý lỗi**: gõ nhầm `roel`) | Cùng một lỗi: JavaScript báo lúc chạy, `tsc` báo trước khi chạy |
| 3 | `03`, `04`, `05` (mỗi file có khối **Dòng lỗi cố ý** ở cuối), `06` (**cố ý lỗi** khi chạy: `any`) | Kiểu cho biến, mảng, Object, hàm; `any` |
| 4 | `07`, `08` (có khối **Dòng lỗi cố ý**) | `type`, `interface`, `readonly` |
| 5 | `09` (có khối **Dòng lỗi cố ý**), `10`, `11` (**cố ý lỗi**: field đọc `this.user` của constructor viết gọn) | `public`/`private`/`readonly`, constructor viết gọn, bẫy field |
| 6 | `types.ts`, `utils/url.ts`, `utils/delay.ts`, `pages/BasePage.ts`, `pages/LoginPage.ts`, `crm-login.ts` | Thực hành: chuyển `BasePage`, `LoginPage` sang TypeScript |
| 9 | `bt3-duyet-code.ts` | Đề bài tập 3: `tsc` **không** báo gì nhưng chạy thì lỗi (4 chỗ tắt kiểm tra kiểu) |

Vì các file `02` đến `11` cố ý giữ lỗi để dạy, `npx tsc --noEmit` trên repo này in đúng 16 lỗi như trong bài (`02`: 1, `03`: 2, `04`: 3, `05`: 3, `07`: 2, `08`: 2, `09`: 2, `11`: 1). Học viên làm theo bài thì xoá khối lỗi sau khi xem.

`10` và `11` dùng constructor viết gọn nên phải chạy kèm cờ:

```bash
node --experimental-transform-types bai-10-typescript/10-constructor-gon.ts
```

## Thử thêm khi dạy

- `11`: sửa class theo cách an toàn trong bài (field chỉ khai báo kiểu, gán trong constructor), `tsc` sạch và chạy ra `locator button "Login"`.
- `crm-login.ts`: đổi `admin.email` thành `admin.emial` và `password` thành `123456` để thấy `TS2551`, `TS2322`; chạy bằng `node` vẫn in `Xong` với email `undefined`.

## Đáp án

Thư mục `dap-an/` (cũng nằm trong `include` nên được `tsc` kiểm). Bài tập 2 tách thành `bt2-types.ts`, `bt2-LoginPage.ts`, `bt2-crm-login.ts` để không sửa file gốc của bài; chạy `node bai-10-typescript/dap-an/bt2-crm-login.ts`.
