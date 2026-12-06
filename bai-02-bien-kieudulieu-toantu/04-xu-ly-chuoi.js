// Chuỗi thật lấy từ thẻ <h1> của trang đăng nhập Admin CRM (\n là ký tự xuống dòng)
const rawHeading = '\n            Login        ';
console.log(rawHeading);

console.log(rawHeading.length); //Độ dài của chuỗi rawHeading là 26 ký tự, bao gồm cả khoảng trắng thừa ở đầu và cuối chuỗi
console.log(rawHeading === 'Login'); //So sánh chuỗi rawHeading với 'Login' sẽ trả về false vì rawHeading có khoảng trắng thừa ở đầu và cuối chuỗi

const heading = rawHeading.trim(); // trim() loại bỏ khoảng trắng thừa ở đầu và cuối chuỗi

console.log(heading);
console.log(heading.length); //Độ dài của chuỗi heading là 5 ký tự
console.log(heading === 'Login');

console.log("=====================")
const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';

console.log(pageTitle.length);
console.log(pageTitle.toLowerCase());
console.log(pageTitle.toUpperCase());
console.log(pageTitle.includes('Login'));
console.log(pageTitle.includes('login'));
console.log(pageTitle.toLowerCase().includes('login'));
console.log(pageTitle.startsWith('Perfex CRM'));
console.log(pageTitle.endsWith('Login'));
console.log(pageTitle.replace('Login', 'Dashboard'));
console.log(pageTitle.split(' - '));
console.log(pageTitle.split(' - ')[1]);
console.log(pageTitle);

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