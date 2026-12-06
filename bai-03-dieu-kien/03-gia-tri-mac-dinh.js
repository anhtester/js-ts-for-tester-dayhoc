// Có đặt BASE_URL thì dùng, không thì chạy trên CRM demo
let BASE_URL = 0;

baseUrl = BASE_URL ?? 'https://crm.anhtester.com';
console.log(`Môi trường test: ${baseUrl}`);

baseUrl = BASE_URL || 'https://crm.anhtester.com';
console.log(`Môi trường test: ${baseUrl}`);

name = "Anh Tester"; 