function buildLoginUrl() {
  const loginPath = '/admin/authentication'; // chỉ sống trong hàm này
  return `https://crm.anhtester.com${loginPath}`;
}
console.log(buildLoginUrl());

const status = 200;
if (status === 200) {
  const message = 'PASS'; // chỉ sống trong khối if
  console.log(message);
}

for (let i = 1; i <= 2; i++) {
  console.log('Lần', i); // i chỉ sống trong vòng for
}

// Ra ngoài khối { } thì biến không còn
console.log(loginPath);
