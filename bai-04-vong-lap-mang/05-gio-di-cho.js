// Giỏ đi chợ: nhiều món nằm trong một biến
let basket = ['rau cải', 'cà chua', 'trứng'];

console.log(basket.length);              // số món trong giỏ
console.log(basket[0]);                  // món đầu tiên: chỉ số 0
console.log(basket[basket.length - 1]);  // món cuối cùng
console.log(basket[3]);                  // chỉ số không tồn tại

// Thêm phần tử vào mảng
basket.push('hành lá');                  // thêm vào cuối giỏ
console.log(basket);

let removed = basket.pop();            // lấy món cuối ra khỏi giỏ
console.log(removed);
console.log(basket);

// Xoá phần tử trong mảng
basket.splice(1, 1); // Xoá phần tử thứ 2 (chỉ số 1) trong giỏ - cà chua
console.log(basket);


let listMenu = [
    "Dashboard",
    "Users",
    "Projects",
    "Test Cases",
    "Test Suites",
    "Test Runs",
    "Reports",
    "Settings",
    "Notifications",
    "Logout"
];

//Tìm kiếm phần tử trong mảng với giá trị cụ thể
let result = listMenu.includes("Reports123");

//So sánh phần tử trong mảng với giá trị cụ thể
console.log(listMenu[0] === "Dashboard");
console.log(listMenu[1] === "Users");

console.log(result);

//Sửa giá trị phần tử trong mảng
listMenu[3] = "Test Cases 123"; // thay đổi giá trị của phần tử thứ 4 (chỉ số 3)

console.log(listMenu);

//So sánh 2 mảng
let listMenu1 = ["Dashboard", "Users", "Projects", "Reports"];

let listMenu2 = ["Dashboard", "Users", "Projects", "Reports"];

let check = listMenu1.length === listMenu2.length &&
    listMenu1.every((value, index) => value === listMenu2[index]);

console.log("So sánh 2 mảng: "+check);