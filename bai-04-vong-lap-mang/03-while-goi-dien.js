// Gọi điện: chưa ai nghe máy thì gọi lại, nhiều nhất 3 lần
const maxCalls = 3;
let callCount = 0;
let isAnswered = true;

while (callCount < maxCalls) {
  if (isAnswered == true) {
    console.log(`Đã có người nghe máy, dừng gọi`);
    break;
  } else {
    callCount++;
    console.log(`Gọi lần ${callCount}: không ai nghe máy`);
  }
}

console.log(`Dừng sau ${callCount} lần gọi`);


while (element.isEnabled() === false || timeout <= 30) {
  timeout++;

  if(element.isEnabled() === true){
    console.log(`Đã tìm thấy phần tử, dừng chờ đợi`);
    break;
  }
}