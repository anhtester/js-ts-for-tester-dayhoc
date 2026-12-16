class WebUI {
  clickElement(locator) {
    //Xử lý việc click vào 1 element với locator chỉ định
  }

  fill(locator, text) {
    //Xử lý điền giá trị vào input
  }
}

//Khởi tạo 1 đối tượng thứ nhất class WebUI để sử dụng
const automationHelper = new WebUI();

//Dùng đối tượng để gọi sử dụng
automationHelper.clickElement("button login");
automationHelper.fill("input password", "123456");

//Khởi tạo 1 đối tượng thứ 2 class WebUI để sử dụng
const automationHelper222 = new WebUI();

//Dùng đối tượng để gọi sử dụng
automationHelper222.clickElement("button login");
automationHelper222.fill("input password", "123456");

class CaptureHelper {
  screenshot() {}

  recordVideo() {}
}

const captureHelper = new captureHelper();

captureHelper.screenshot();

class API_Helper {
  sendRequest(boby) {}

  checkResponse() {}

  checkStatusCode() {}
}
