//Biến toàn cục (global variable) là biến được khai báo bên ngoài hàm, có thể sử dụng ở bất kỳ đâu trong file
let globalTotalCustomer = "1000"; //Giả sử lấy được số lượng customer là 4584

let soLuongTCSuccess = 0;

function getCustomerTotal() {
  //Dùng automation Playwight để get text từ UI số lượng cutsomer
  const totalCustomer1 = "4585"; //Giả sử lấy được số lượng customer là 4584
  console.log("Tổng số lượng customer bên ngoài hàm: " + globalTotalCustomer);
  return totalCustomer1; //Mang giá trị ra ngoài hàm để có thể sử dụng ở bên ngoài hàm

  console.log("Automation: " + 123456); //Câu lệnh này sẽ không được thực thi vì nằm sau return
}

function getCustomerTotal2() {
  //Dùng automation Playwight để get text từ UI số lượng cutsomer
  const globalTotalCustomer = "4584"; //Giả sử lấy được số lượng customer là 4584
  console.log("Tổng số lượng customer bên trong hàm: " + globalTotalCustomer);
}

console.log("Tổng số lượng customer: " + getCustomerTotal());

console.log("Tổng số lượng customer 2: " + getCustomerTotal2());

const totalCustomer = getCustomerTotal(); //Gán giá trị trả về của hàm vào biến totalCustomer
console.log("So sánh Tổng số lượng customer (gán biến): " + (totalCustomer === "4584" ? "Đúng" : "Sai"));


//Hàm CÓ trả về sẽ làm trung gian tính toán cho 1 hàm khác

//Hàm KHÔNG trả về sẽ là hàm chạy trực tiếp

function TC01_verifyTheTotalCustomer() {
      console.log("Tổng số lượng customer bên ngoài hàm: " + globalTotalCustomer);
      //Login CRM
      //Đi đến trang customer
      //Get total customer from UI
      const totalCustomer = getCustomerTotal(); //Gọi hàm getCustomerTotal() để lấy giá trị trả về
      //So sánh với giá trị mong muốn
      console.log("So sánh Tổng số lượng customer (hàm verify): " + (totalCustomer === "4584" ? "Đúng" : "Sai"));

      soLuongTCSuccess++;
}

function getCustomerTotalOnDashboard() {
      //Dùng automation Playwight để get text từ UI số lượng cutsomer trên dashboard
      const totalCustomerOnDashboard = "3000"; //Giả sử lấy được số lượng customer là 4584
      return totalCustomerOnDashboard; //Mang giá trị ra ngoài hàm để có thể sử dụng ở bên ngoài hàm
}

TC01_verifyTheTotalCustomer();

function TC02_verifyTheTotalCustomerOnDashboard(){
      //Login CRM
      //Đi đến trang dashboard
      //Đi đến trang customer
      //Get total customer from Customer page
      const totalCustomer = getCustomerTotal(); //Gọi hàm getCustomerTotal() để lấy giá trị trả về
      //Đi trở lại trang dashboard
      //Get total customer from Dashboard page
      const totalCustomerOnDashboard = getCustomerTotalOnDashboard(); //Gọi hàm getCustomerTotalOnDashboard() để lấy giá trị trả về
      //So sánh với giá trị mong muốn
      console.log("So sánh Tổng số lượng customer (hàm verify): " + (totalCustomer === "4584" ? "Đúng" : "Sai"));
      soLuongTCSuccess++;
}

TC02_verifyTheTotalCustomerOnDashboard();

console.log("Số lượng test case thành công: " + soLuongTCSuccess);