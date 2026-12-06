# Bài tập 4 - Đáp án

| # | Lệnh AI đề xuất | Vì sao sai | Sửa thành |
|---|---|---|---|
| 1 | `git add .` khi chưa có `.gitignore` | Đưa cả `node_modules` và `.env` vào commit | Viết `.gitignore` trước, đọc `git status` rồi mới add |
| 2 | `git commit -m "update"` | Lịch sử không cho biết đã sửa gì | Ghi rõ sửa gì, ở đâu |
| 3 | Remote dạng `https://<ten-ban>:<TOKEN>@github.com/...` | Token nằm trong cấu hình repo và lịch sử lệnh, dễ lộ | Địa chỉ không kèm token; đăng nhập qua Git Credential Manager hoặc `gh auth login` |
| 4 | `git push -u origin master` | Repo dùng nhánh `main`: `error: src refspec master does not match any` | `git push -u origin main` (xem tên nhánh bằng `git branch`) |
| 5 | `git push --force` | Ghi đè lịch sử chung, mất commit của người khác | Bỏ hẳn; lần push đầu đã xong ở dòng trên |

Chuỗi lệnh đúng:

```bash
git init
# Tạo file .gitignore ở gốc project với nội dung:
#   node_modules/
#   .env
#   test-results/
#   playwright-report/
#   .DS_Store
git status
git check-ignore -v .env
git add .
git commit -m "Khởi tạo project js-ts-for-tester: code 6 bài đầu"
git remote add origin https://github.com/<ten-ban>/js-ts-for-tester.git
git push -u origin main
```
