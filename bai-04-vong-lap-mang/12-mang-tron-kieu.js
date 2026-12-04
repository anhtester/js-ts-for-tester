// JavaScript KHÔNG bắt các phần tử trong mảng phải cùng kiểu
const mixed = ['admin@example.com', 30000, true, undefined, ['chromium', 'firefox']];

for (const item of mixed) {
  console.log(typeof item, '|', item);
}
console.log(Array.isArray(mixed[4]));

// Mảng cùng kiểu: một cách xử lý dùng được cho MỌI phần tử
const emails = ['  Admin@Example.com', 'pm@example.com '];
for (const email of emails) {
  console.log(email.trim().toLowerCase());
}

// Mảng trộn kiểu: tới phần tử không phải chuỗi là chương trình dừng
for (const item of mixed) {
  console.log(item.trim());
}
