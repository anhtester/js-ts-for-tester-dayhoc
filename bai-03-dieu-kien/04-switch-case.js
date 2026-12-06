const hangThanhVien = "vàng";
const giaGoc = 500000;
let phanTramGiam;

switch (hangThanhVien) {
  case "kim cương":
    phanTramGiam = 20;
    break;
  case "vàng":
    phanTramGiam = 10;
  case "bạc":
    phanTramGiam = 5;
    break;
  default:
    phanTramGiam = 0;
}

if (hangThanhVien === "kim cương") {
  phanTramGiam = 20;
} else if (hangThanhVien === "vàng") {
  phanTramGiam = 10;
} else if (hangThanhVien === "bạc") {
  phanTramGiam = 5;
} else {
  phanTramGiam = 0;
}

const phaiTra = (giaGoc * (100 - phanTramGiam)) / 100;

console.log(
  `Hạng ${hangThanhVien}: giảm ${phanTramGiam}%, phải trả ${phaiTra}`,
);


// Không đặt ENV thì chạy trên CRM demo (prod)
const env = (process.env.ENV ?? 'prod').trim().toLowerCase();
const loginPath = '/admin/authentication';
let baseUrl;

var nangluc= "";

switch (env) {
  case 'dev':
    baseUrl = 'https://dev.crm.example.com';
    break;
  case 'staging':
    baseUrl = 'https://staging.crm.example.com';
    break;
  case 'prod':
    baseUrl = 'https://crm.anhtester.com';
    break;
  default:
    console.log(`ENV="${env}" không hợp lệ. Chỉ nhận: dev | staging | prod`);
}

let baseUrl_dev = 'https://dev.crm.anhtester.com';
let baseUrl_staging = 'https://staging.crm.anhtester.com';
let baseUrl_prod = 'https://crm.anhtester.com';


