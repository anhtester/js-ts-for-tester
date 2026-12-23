try {
  // Địa chỉ không tồn tại nên dòng này ném lỗi
  const response = await fetch('https://crm-khong-ton-tai.invalid');
  console.log('Status:', response.status);
} catch (error) {
  console.log('Có lỗi xảy ra:', error.message);
}
