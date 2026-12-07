const fs = require('fs');
const path = require('path');

// 1. Đọc file JSON (gốc là MẢNG) và chuyển thành mảng object
const filePath = path.join(__dirname, '08-mang-JSON.json');
const customers = JSON.parse(fs.readFileSync(filePath, 'utf8'));

console.log(Array.isArray(customers)); // true - gốc là mảng
console.log(customers.length);         // 5 - không có "total", đếm bằng length

// 2. Truy xuất: gốc là mảng nên dùng [index] ngay, không cần .customers
console.log(customers[0].company);
console.log(customers[1].contacts[1].email);
console.log(customers[customers.length - 1].city); // phần tử cuối cùng

// 3. Duyệt mảng bằng for...of
console.log('\n--- Danh sách khách hàng ---');
for (const customer of customers) {
  const status = customer.isActive ? 'Hoạt động' : 'Ngừng';
  console.log(`${customer.id} | ${customer.company} | ${customer.city} | ${status}`);
}

// 4. Lọc các khách hàng đang hoạt động
const activeCustomers = customers.filter((customer) => customer.isActive);
console.log(`\nSố khách hàng đang hoạt động: ${activeCustomers.length}`);

// 5. Tìm khách hàng theo id
const customer303 = customers.find((customer) => customer.id === 303);
console.log(`Khách hàng 303: ${customer303.company}`);

// 6. Kiểm tra mảng rỗng: khách hàng nào chưa có người liên hệ
for (const customer of customers) {
  if (customer.contacts.length === 0) {
    console.log(`${customer.company} chưa có người liên hệ`);
  }
}

// 7. Lấy email người liên hệ chính (isPrimary) của từng khách hàng
console.log('\n--- Email liên hệ chính ---');
for (const customer of customers) {
  const primary = customer.contacts.find((contact) => contact.isPrimary);
  if (primary) {
    console.log(`${customer.company}: ${primary.email}`);
  }
}
