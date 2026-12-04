const adminUser = {
  email: 'admin@example.com',
  timeout: 30000,
  isActive: true,
  permissions: ['customers', 'projects'],
  profile: { language: 'en' },
};

// Object: mỗi key một kiểu riêng là chuyện bình thường
for (const key of Object.keys(adminUser)) {
  const value = adminUser[key];
  const kind = Array.isArray(value) ? 'mảng' : typeof value;
  console.log(`${key}: ${kind}`);
}

// typeof không phân biệt được mảng với Object, Array.isArray thì được
console.log(typeof adminUser.permissions, typeof adminUser.profile);
console.log(Array.isArray(adminUser.permissions), Array.isArray(adminUser.profile));

// Mảng có length, Object thì không
console.log(adminUser.permissions.length);
console.log(adminUser.profile.length);
console.log(Object.keys(adminUser).length);

// Mảng duyệt thẳng bằng for...of, Object thì không
for (const item of adminUser.profile) {
  console.log(item);
}
