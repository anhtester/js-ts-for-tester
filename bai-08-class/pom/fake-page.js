// Trang giả: có các method cùng tên với page của Playwright, chỉ in ra log
export const fakePage = {
  goto(url) {
    console.log(`  [page] goto ${url}`);
  },
  fill(label, value) {
    const shown = label === 'Password' ? '***' : value; // không in mật khẩu ra log
    console.log(`  [page] fill "${label}" = ${shown}`);
  },
  click(name) {
    console.log(`  [page] click "${name}"`);
  },
  title() {
    return 'Perfex CRM | Anh Tester Demo - Login';
  },
};
