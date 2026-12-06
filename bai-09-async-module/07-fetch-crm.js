const baseUrl = 'https://crm.anhtester.com';
const loginPath = '/admin/authentication';
const expectedTitle = 'Perfex CRM | Anh Tester Demo - Login';

async function main() {
  // 1. Gửi yêu cầu lấy trang, đợi máy chủ trả lời
  const response = await fetch(`${baseUrl}${loginPath}`);
  console.log('Status :', response.status);

  // 2. Đọc nội dung HTML của trang, cũng phải đợi
  const html = await response.text();
  console.log('Kiểu   :', typeof html);

  // 3. Cắt lấy phần chữ nằm giữa <title> và </title>
  const start = html.indexOf('<title>') + '<title>'.length;
  const end = html.indexOf('</title>');
  const title = html.slice(start, end).trim();
  console.log('Tiêu đề:', title);

  console.log('Kết quả:', title === expectedTitle ? 'PASS' : 'FAIL');
}

main();
