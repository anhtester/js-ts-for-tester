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
  "Logout",
];

// Độ dài của mảng
console.log(listMenu.length);

for (let i = 0; i < listMenu.length; i++) {
//   console.log(`${i + 1}. ${listMenu[i]}`);

  //Vị trí
  console.log(`Vị trí: ${i}`);

  //Giá trị
  console.log(`Giá trị: ${listMenu[i]}`);
}
