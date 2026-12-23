async function getTitle(url) {
  try {
    const response = await fetch(url);  // chờ máy chủ trả lời
    const html = await response.text(); // chờ đọc hết nội dung trang

    // Cắt lấy phần chữ nằm giữa <title> và </title>
    const start = html.indexOf('<title>') + '<title>'.length;
    const title = html.slice(start, html.indexOf('</title>')).trim();

    console.log('Status :', response.status);
    console.log('Tiêu đề:', title);
  } catch (error) {
    console.log('Có lỗi xảy ra:', error.message);
    console.log('Nguyên do    :', error.cause?.code);
  }
}

console.log('--- Địa chỉ đúng ---');
await getTitle('https://crm.anhtester.com/admin/authentication');

console.log('--- Địa chỉ sai ---');
await getTitle('https://crm-khong-ton-tai.invalid/admin/authentication');
