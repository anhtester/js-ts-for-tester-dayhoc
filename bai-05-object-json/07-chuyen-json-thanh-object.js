const fs = require('fs');
const path = require('path');

// Cách 1: Đọc file ra chuỗi JSON, rồi dùng JSON.parse để chuyển thành object
// __dirname là thư mục chứa file này, giúp chạy từ thư mục nào cũng tìm đúng file
const filePath = path.join(__dirname, '06-vi-du-JSON.json');
const jsonText = fs.readFileSync(filePath, 'utf8'); // Lúc này vẫn chỉ là CHUỖI
const data = JSON.parse(jsonText);                  // Giờ mới là OBJECT

console.log(typeof jsonText); // string
console.log(typeof data);     // object

// Cách 2: Khai báo chuỗi JSON ngay trong code (giống response API trả về)
// Dùng dấu backtick ` ` để viết chuỗi nhiều dòng, bên trong vẫn phải đúng luật JSON:
// key và chuỗi dùng nháy kép, không có dấu phẩy thừa ở cuối
const jsonString = `{
  "total": 2,
  "customers": [
    {
      "id": 201,
      "company": "Công ty TNHH Hoa Sen Việt",
      "city": "Cần Thơ",
      "isActive": true,
      "contacts": [
        { "name": "Trương Mỹ Linh", "email": "linh.truong@hoasen.example.com", "isPrimary": true }
      ]
    },
    {
      "id": 202,
      "company": "Công ty Cổ phần Xây dựng Đại Dương",
      "city": "Hải Phòng",
      "isActive": false,
      "contacts": []
    }
  ]
}`;

const data2 = JSON.parse(jsonString);

console.log(typeof jsonString); // string
console.log(typeof data2);      // object
console.log(data2.customers[0].company);
console.log(data2.customers[0].contacts[0].name);
console.log(data2.customers[1].contacts.length); // 0 - khách hàng chưa có liên hệ

// Đã là object thì truy xuất bằng dấu chấm và [index] như bình thường
console.log(data.total);
console.log(data.customers[0].company);
console.log(data.customers[0].contacts[0].email);

// Duyệt mảng customers lấy ra các khách hàng đang hoạt động
for (const customer of data.customers) {
  if (customer.isActive) {
    console.log(`${customer.id} - ${customer.company} (${customer.city})`);
  }
}
