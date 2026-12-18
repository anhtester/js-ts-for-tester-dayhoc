// class WebUI {
//   clickElement(locator) {
//     //Xử lý việc click vào 1 element với locator chỉ định
//   }

//   fill(locator, text) {
//     //Xử lý điền giá trị vào input
//   }
// }

// //Khởi tạo 1 đối tượng thứ nhất class WebUI để sử dụng
// const automationHelper = new WebUI();

// //Dùng đối tượng để gọi sử dụng
// automationHelper.clickElement("button login");
// automationHelper.fill("input password", "123456");

// //Khởi tạo 1 đối tượng thứ 2 class WebUI để sử dụng
// const automationHelper222 = new WebUI();

// //Dùng đối tượng để gọi sử dụng
// automationHelper222.clickElement("button login");
// automationHelper222.fill("input password", "123456");

// class CaptureHelper {
//   screenshot() {}

//   recordVideo() {}
// }

// const captureHelper = new captureHelper();

// captureHelper.screenshot();

// class API_Helper {
//   sendRequest(boby) {}

//   checkResponse() {}

//   checkStatusCode() {}
// }

class HocSinh{

  diaChiTruong = "Hà Nội";
  diemTB = "8";

  constructor(name, age, address){
    this.hoTen = name;
    this.tuoi = age;
    this.diaChi = address;
  }

  getInfo(){
    console.log("Họ tên: " + this.hoTen);
    console.log("Tuổi: " + this.tuoi);
    console.log("Địa chỉ: " + this.diaChi);
    console.log("Địa chỉ trường: " + this.diaChiTruong);
  }

  getThongTin(){
    console.log("Họ tên: " + this.hoTen);
    console.log("Tuổi: " + this.tuoi);
    console.log("Địa chỉ: " + this.diaChi);
  }

  //Hàm có trả về, từ khoá "get" không bắt buộc
  getTuoi(){
    return this.tuoi;
  }

  //Chữ "get" này nếu dùng thì khi gọi không dùng dấu ngoặc tròn dạng hàm
  //Bản chất nó đang là Getter (hình dung giống biến)
  get getDiemTB(){
    return this.diemTB;
  }

}

const hocSinh1 = new HocSinh("Nguyen Van A", 20, "HCM");
const hocSinh2 = new HocSinh("Nguyen Van B", 21, "Cần Thơ");
const hocSinh3 = new HocSinh("Nguyen Van C", 22, "Đà Nẵng");

hocSinh1.getInfo();
//hocSinh1.getThongTin();
console.log("=====================================");
//hocSinh2.getInfo();

console.log(hocSinh1.getDiemTB);

console.log(hocSinh1.getDiemTB + 12);

console.log(Number(hocSinh1.getDiemTB) + 12);

console.log(typeof hocSinh1.getDiemTB);


class NhanVien {

  hoten = "Nguyen Van A";
  tuoi = 30;

  getInfo(){
    console.log(this.hoten);
    console.log(this.tuoi);
  }

}

const nhanVien1 = new NhanVien();

nhanVien1.getInfo();


class FileUtils {

  readFileExcel(filePath, sheetName){

  }

  writeFileExcel(filePath, sheetName, value, rowIndex, columIndex){

  }

}

const fileUtils = new FileUtils();
fileUtils.readFileExcel("src/test-data/data_crm.xlsx", "login");