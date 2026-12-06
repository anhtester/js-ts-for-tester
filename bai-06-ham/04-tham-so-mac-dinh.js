// baseUrl có giá trị mặc định: không truyền thì dùng CRM demo
function buildUrl(path, baseUrl = 'https://crm.anhtester.com') {
  return `${baseUrl}${path}`;
}

console.log(buildUrl('/admin/authentication'));
console.log(buildUrl('/admin/authentication', 'http://localhost:8080'));

// Sai: tham số mặc định đứng TRƯỚC tham số bắt buộc
function buildUrlSai(baseUrl = 'https://crm.anhtester.com', path) {
  return `${baseUrl}${path}`;
}

console.log(buildUrlSai('/admin/authentication'));
