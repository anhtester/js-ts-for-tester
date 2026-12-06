// Sai: JavaScript hiểu { } ngay sau => là THÂN HÀM, không phải Object
const createUserSai = (role) => { role: role };
console.log(createUserSai('admin'));

// Đúng: bọc Object trong ngoặc tròn
const createUser = (role) => ({ role: role, email: `${role}@example.com` });
console.log(createUser('admin'));
