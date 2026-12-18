// "import": lấy class từ file khác (cùng thư mục nên dùng './')

import { BasePage } from "./BasePage.js";

class LoginPage {
  // Khởi tạo đối tượng 1 lần, các hàm bên dưới dùng chung
  basePage = new BasePage();

  constructor(){

  }

  //Gọi hàm để sử dụng trong một class là không được
  //Phải gọi hàm này trong hàm đang khai báo
  //this.basePage.verifyTitle();

  login(email, password) {

    this.basePage.verifyTitle();

    this.basePage.open();
    this.basePage.fill('Email', email);
    this.basePage.fill('Password', password);
    this.basePage.click('Login');
  }

  verifyTitle(expectedTitle) {
    let basePage1 = new BasePage();
    const actualTitle = basePage1.getTitle();
    console.log(actualTitle === expectedTitle ? 'Tiêu đề đúng' : 'Tiêu đề sai');
  }

  logout() {
    this.basePage.click('Logout');
  }
}

const loginPage = new LoginPage();
loginPage.login('admin@example.com', '123456');
loginPage.verifyTitle('Trang đăng nhập');
loginPage.logout();