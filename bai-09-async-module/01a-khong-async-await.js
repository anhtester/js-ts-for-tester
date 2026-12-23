function openPage() {
  // setTimeout: 1000 mili giây (1 giây) sau mới in, giống trang mất 1 giây để mở
  setTimeout(() => console.log('1. Trang đã mở xong'), 1000);
}

function main() {
  openPage();
  console.log('2. Điền email');
  console.log('3. Bấm nút Login');
}

main();
