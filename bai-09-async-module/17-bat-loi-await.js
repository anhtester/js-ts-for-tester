// Tên miền .invalid không bao giờ tồn tại, dùng để tạo lỗi kết nối
const wrongUrl = 'https://crm-khong-ton-tai.invalid/admin/authentication';

try {
  console.log('Đang mở', wrongUrl);
  const response = await fetch(wrongUrl); // Promise bị từ chối, await ném lỗi
  console.log('Status:', response.status);
} catch (error) {
  console.log('Tên lỗi   :', error.name);
  console.log('Thông báo :', error.message);
  console.log('Nguyên do :', error.cause.code);
}
