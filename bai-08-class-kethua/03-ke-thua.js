// Class cha: phần mà trang nào cũng có
class BasePage {
  constructor(path, title) {
    this.url = `https://crm.anhtester.com${path}`;
    this.title = title;
  }

  open() {
    console.log(`Mở trang ${this.url}`);
  }

  getTitle() {
    return this.title;
  }

  getURL(){
    console.log("URL: /authen"); //Thuộc class Cha
  }
}

// Class con: có mọi thứ của BasePage, thêm phần riêng của trang đăng nhập
class LoginPage extends BasePage{
  constructor() {
    // super(...) gọi constructor của class cha (BẮT BUỘC)
    super('/admin/authentication', 'Perfex CRM | Anh Tester Demo - Login');

    this.emailLabel = 'Email Address';
  }

  login(email) {
    console.log(`Điền "${email}" vào ô ${this.emailLabel} rồi bấm Login`);
  }

  getURL(){
    super.getURL(); //gọi hàm getURL() từ class Cha, dùng từ khoá super
    //console.log("URL: /login"); //Thuộc class con
  }

}

const loginPage = new LoginPage();

loginPage.open();                     // method kế thừa từ BasePage
console.log(loginPage.getTitle());    // method kế thừa từ BasePage
loginPage.login('admin@example.com'); // method riêng của LoginPage
console.log(loginPage);

class CustomerPage extends BasePage{

    constructor(){
        super('/admin/client', 'Customer Management');
    }

    addCustomer(customerName){
        console.log("add new customer " + customerName);
    }

    getURL(){
        console.log("URL: /client");
    }

}

const loginPage2 = new LoginPage();
console.log(loginPage2.getTitle()); 
loginPage2.login('admin@example.com');
loginPage2.getURL(); //Đang gọi của thằng con

// const basePage = new BasePage('/admin/client', 'Customer Management');
// basePage.getURL();

const customerPage = new CustomerPage();
console.log(customerPage.getTitle());
customerPage.addCustomer("Anh Tester 01");
customerPage.getURL();


class TC_Login extends LoginPage{
    constructor(){
        super();
    }

    tc01(){
        console.log("Chạy TC01.");
    }
}

const tc_login = new TC_Login();
console.log(tc_login.getTitle()); //Của thằng Ông Nội BasePage
tc_login.login(); //Của thằng Cha LoginPage
tc_login.tc01(); //Của thằng con này