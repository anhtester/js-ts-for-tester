const users = [
  { email: 'admin@example.com', role: 'admin' },
  { email: 'customer@example.com', role: 'customer' },
];

const getEmails = (list) => { list.map((user) => user.email); };
console.log(getEmails(users));

const createResult = (status) => { status: status };
console.log(createResult('PASS'));

function buildUrl(baseUrl = 'https://crm.anhtester.com', path) {
  return `${baseUrl}${path}`;
}
console.log(buildUrl('/admin/authentication'));

function getRole() {
  return users[0].role;
}
console.log(getRole);

function done() {
  console.log('xong');
}
setTimeout(done(), 100);
