function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// SAI: hàm thường (không có chữ async) mà dùng await
function openLoginPage() {
  await delay(1000);
  console.log('Trang đã mở');
}

openLoginPage();
