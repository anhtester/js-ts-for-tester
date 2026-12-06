// Kiểm trang đăng nhập bằng fetch thật: status phải là 200 và tiêu đề phải đúng
export async function checkLoginPage(url, expectedTitle) {
  let response;
  try {
    response = await fetch(url);
  } catch (error) {
    // Có xử lý thật: thêm thông tin rõ nghĩa rồi NÉM LẠI, giữ lỗi gốc trong cause
    throw new Error(`Không kết nối được tới ${url} (${error.cause?.code ?? error.message})`, { cause: error });
  }

  if (response.status !== 200) {
    throw new Error(`Trang ${url} trả về status ${response.status}, mong đợi 200`);
  }

  const html = await response.text();
  const start = html.indexOf('<title>') + '<title>'.length;
  const title = html.slice(start, html.indexOf('</title>')).trim();

  if (title !== expectedTitle) {
    throw new Error(`Tiêu đề sai: mong đợi "${expectedTitle}", thực tế "${title}"`);
  }

  return { status: response.status, title };
}
