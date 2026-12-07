const adminUser = {
  email: "admin@example.com",
  role: "admin",
  tempNote: "ghi chú tạm",
};

adminUser.role = "project-manager"; // sửa thuộc tính đã có
adminUser.isActive = true; // thêm thuộc tính mới
delete adminUser.tempNote; // xoá thuộc tính

//console.log(adminUser);

let ADMIN_EMAIL = undefined; // giả sử biến này chưa được gán giá trị

let testUser = {
  email: ADMIN_EMAIL ?? "admin123@example.com",
  password: "test123",
  role: "user",
  status: "active",
};

testUser.status = "inactive"; // sửa thuộc tính đã có

console.log(testUser["email"]); // in ra giá trị thuộc tính email

//console.log(testUser);

for (let userKey of Object.keys(testUser)) {
  console.log(`${userKey} : ${testUser[userKey]}`);
}
