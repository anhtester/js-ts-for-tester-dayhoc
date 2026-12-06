const mau = "Tím";

// if (mau === "Xanh") {
//   console.log("Đi tiếp");
// } else {
//   console.log("Dừng lại");
// }

// if (mau === "Xanh") {
//   console.log("Đi tiếp");
// } else if (mau === "Đỏ") {
//   console.log("Dừng lại");
// } else if (mau === "Vàng") {
//   console.log("Chạy chậm");
// } else {
//   console.log("Đèn hư! Chạy từ từ quan sát");
// }

let diemTB = 4;

if (diemTB >= 8) {
  console.log("Học sinh giỏi");
} else if (diemTB >= 7 && diemTB < 8) {
  console.log("Học sinh khá");
} else if (diemTB >= 5 && diemTB < 7) {
    console.log("Học sinh trung bình");
} else {
    console.log("Học sinh yếu");
}

const headerText = "Please Login"; //Ngày hôm sau nó được lấy từ Playwright automation

if (headerText === "Login") {
  console.log("Đã đến trang đăng nhập"); //Passed
} else {
  console.log("Chưa đến trang đăng nhập"); //Failed
}

const alertText = "Login successfully.";

if (alertText === "Login successfully.") {
  console.log("Đăng nhập thành công");
} else {
  console.log("Đăng nhập thất bại");
}


// let ENV = "DEV";
// let URL;

// if (ENV === "DEV") {
//   URL = "https://dev.example.com";
// } else if (ENV === "STAGING") {
//   URL = "https://staging.example.com";
// } else {
//   URL = "https://prod.example.com";
// }

const gioitinh = "Nam";
const tuoi = 17;

if (gioitinh === "Nam" || tuoi >= 18) {
    console.log("Bạn đi NVQS");
} else {
    console.log("Bạn chưa đủ điều kiện đi NVQS");
}

let headless = true;
if(!headless) {
    console.log("Chạy chế độ headless");
}else {
    console.log("Chạy chế độ headed");
}
