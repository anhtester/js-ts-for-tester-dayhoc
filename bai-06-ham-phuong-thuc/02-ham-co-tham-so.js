function loginCRM(email, password) {
  console.log("Đăng nhập CRM");
  console.log("Điền email: " + email);
  console.log("Điền password: " + password);
}

loginCRM("admin@example.com", "123456");

loginCRM("user@example.com", "654321");

loginCRM("guest@example.com", "guest123");

function tinhLaiSuat(tienGui, laiSuat, thoiGian){
  const tienLai = tienGui * (laiSuat/100) * thoiGian;
  return tienLai;
}

const tienLaiCuoi = tinhLaiSuat(100000000, 0.8, 12); // Tính lãi suất cho 1 triệu đồng với lãi suất 10% và thời gian 1 năm
console.log("Tiền lãi: " + tienLaiCuoi);

const tienLaiCuoi2 = tinhLaiSuat(200000000, 0.6, 6); // Tính lãi suất cho 1 triệu đồng với lãi suất 10% và thời gian 1 năm
console.log("Tiền lãi: " + tienLaiCuoi2);