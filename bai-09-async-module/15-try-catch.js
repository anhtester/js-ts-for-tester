// Chuỗi JSON thừa dấu phẩy cuối, giống lỗi ở bài Object và JSON
const jsonText = '{"email":"admin@example.com","role":"admin",}';

try {
  console.log('1. Bắt đầu đọc data test');
  const user = JSON.parse(jsonText); // dòng này ném lỗi
  console.log('2. Dòng này bị bỏ qua khi có lỗi', user);
} catch (error) {
  console.log('3. Vào catch:', error.name, '-', error.message);
} finally {
  console.log('4. finally luôn chạy, có lỗi hay không');
}

console.log('5. Chương trình vẫn chạy tiếp');
