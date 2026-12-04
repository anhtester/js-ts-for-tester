// Mã HTTP gom từ hai nguồn: log của công cụ (số) và file Excel (chuỗi)
const statusCodes = [200, '200', 404, '500', 200];

// Nhìn bằng mắt: 3 request thành công, có 1 request lỗi 500
console.log(statusCodes.filter(code => code === 200).length);
console.log(statusCodes.includes(500));

// Soi kiểu của từng phần tử
console.log(statusCodes.map(code => typeof code));
console.log(statusCodes.every(code => typeof code === 'number'));

// Đưa tất cả về CÙNG MỘT KIỂU rồi mới xử lý
const codes = statusCodes.map(code => Number(code));
console.log(codes);
console.log(codes.filter(code => code === 200).length);
console.log(codes.includes(500));
