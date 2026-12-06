//Ghép chuỗi dùng dấu cộng (+) hoặc template string (``)
let firstName = 'Anh';
let lastName = 'Tester';
let fullName = `${firstName}     ${lastName}`;

console.log("Họ và Tên: " + firstName);
console.log(`Họ và Tên: ${firstName} ${lastName}`);

let number = 3000;
let numberString = 2000;
console.log(number + numberString); // 30002000

console.log(fullName);

//Tách chuỗi dùng split() và lấy phần tử trong mảng kết quả
const pageTitle = 'Perfex CRM | Anh Tester Demo - Login - Dashboard';
const pageTitleArray = pageTitle.split(' - ');
//['Perfex CRM | Anh Tester Demo', 'Login', 'Dashboard']
console.log(pageTitleArray);
console.log(pageTitleArray[1]);
console.log(pageTitleArray[2]);

let str1 = pageTitleArray[1];
console.log(str1 === 'Login'); // true
let str2 = pageTitleArray[2];
console.log(str2 === 'Dashboard'); // true

console.log(pageTitle === 'Perfex CRM | Anh Tester Demo - Login - Dashboard'); // true

let str3 = "Showing 1 to 25 of 4,254 entries"; //Từ automation Playwright lấy được
let soItem = str3.split(' ')[5]; //Tách chuỗi str3 thành mảng và lấy phần tử thứ 4 (index 3) là số lượng item
console.log(soItem); //4,254
let soItemNumber = Number(soItem.replace(',', '')); //Chuyển chuỗi "4,254" thành số 4254
console.log(soItemNumber); //4254
console.log(soItemNumber === 4254); // true
console.log(soItemNumber + 16); // 4270