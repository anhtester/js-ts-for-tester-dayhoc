class PlaywrightHelper {

    constructor(page) {
        this.page = page;
    }

    clickElement(locator) {
        //Xử lý click vào element
        sleep(1000); //Tạm dừng 1s trước khi click
        this.page.locator(locator).click(); //Của thư viện Playwright
    }

    fillInput(locator, text) {
        //Xử lý điền giá trị vào input
        sleep(1000); //Tạm dừng 1s trước khi điền
        
        this.page.locator(locator).fill(text); //Của thư viện Playwright
        //Ghi logs
        //Ghi Allure report
        //Xử lý wait theo ý muốn riêng
    }

    selectOption(locator, option) {
        //Xử lý chọn option trong select
    }

    getText(locator) {
        //Xử lý lấy text từ element
        //Trả về chuỗi
        //Muốn cộng trừ nhân chia thì buộc phải ép kiểu, dùng Number
    }

    acceptAlert() {
        //Xử lý accept alert
    }


}


const playwrightHelper = new PlaywrightHelper(page);

playwrightHelper.clickElement("button login");