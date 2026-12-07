const adminUser = {
  email: "admin@example.com",
  role: "admin",
  profile: {
    displayName: "Admin Anh Tester",
    language: "en",
    address: {
      city: "Hà Nội",
      country: "Việt Nam",
    },
  },
};

//Truy xuất giá trị thuộc tính trong object nhiều cấp
console.log(adminUser.profile.displayName);
console.log(adminUser.profile.address.city);

//Cập nhật giá trị thuộc tính trong object nhiều cấp
adminUser.profile.language = "vi";
adminUser.profile.address.city = "Hồ Chí Minh";

console.log(adminUser.profile.address.city);
//console.log(adminUser);

//Xoá thuộc tính trong object nhiều cấp
// delete adminUser.profile.address.country;
// delete adminUser.profile.address.city;
delete adminUser.profile.address;

//In object xuống dòng cho đẹp: JSON.stringify(object, null, số khoảng trắng thụt lề)
// console.log(JSON.stringify(adminUser, null, 2));

//expect(adminUser.profile.address).to.equal("ABC");