# Bài 7: Quản lý source code với Git và GitHub

Bài này chủ yếu là lệnh Git gõ ở Terminal, nên thư mục chỉ giữ **trạng thái cuối** của các file học viên tạo trong bài.

| Phần | File | Nội dung |
|---|---|---|
| 3 | `.gitignore` (ở gốc project) | `node_modules/`, `.env`, `test-results/`, `playwright-report/`, `.DS_Store` |
| 4, 5, 7 | `ghi-chu.md` | File dùng để học `add`, `commit`, `diff`, `restore`, `pull` |
| 6 | `xung-dot.js` | Bản **sau khi đã sửa merge conflict**: giữ `localhost` của `main`, đưa `/admin` vào `baseUrl` |
| 10 | `bt4-duyet-lenh.md` | Đề bài tập 4, chuỗi lệnh **cố ý sai**, không chạy |

```bash
node bai-07-git/xung-dot.js
```

## Dựng lại tình huống khi dạy

- `ghi-chu.md` lúc đầu chỉ có 3 dòng (tiêu đề, dòng trống, `- git status: xem trạng thái`); sửa dần theo Phần 4. Dòng `git pull` là dòng thêm từ bản clone ở Phần 5, dòng `git switch -c` thêm ở Phần 7.
- `xung-dot.js` lúc đầu chỉ có `baseUrl`, `loginPath` và một `console.log`. Làm lại Phần 6 trên một nhánh tạm để học viên thấy dấu `<<<<<<<`, `=======`, `>>>>>>>`; kiểm bằng `git diff --check` trước khi commit.
- Lỡ commit `.env` (Phần 3, mục 4): dựng repo thử riêng (ví dụ `D:\AnhTester\demo-env`) với mật khẩu giả, không làm trên repo này.

## Đáp án

Thư mục `dap-an/`: `bt2-lenh-git.md` (bài 2, mẫu), `bt3-config.js` (bài 3, sau khi sửa conflict giữ `60000`), `bt4-duyet-lenh.md` (bài 4). Bài tập 1 là đưa project lên GitHub, không có file.
