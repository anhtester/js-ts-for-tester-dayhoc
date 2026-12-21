class BasePage {
      #headerPage = "Management";

      getHeaderPage(){
            return this.#headerPage;
      }
}

class LoginPage extends BasePage{
      #headerPage = "Login";

      getHeaderPage(){
            super.getHeaderPage();//hàm của thằng cha
            return this.#headerPage;
      }
}

const loginPage = new LoginPage();
console.log(loginPage.getHeaderPage());

const basePage = new BasePage();
console.log(basePage.getHeaderPage());


class CustomerPage{
      #headerPage = "Customer Management";

      getHeaderPage(){
            return this.#headerPage;
      }
}

const customerPage = new CustomerPage();
console.log(customerPage.getHeaderPage());