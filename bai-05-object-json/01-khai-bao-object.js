const nhanVien ={
      hoTen : "Nguyen Van A",
      tuoi : 30,
      diaChi : "Ha Noi",
      chucVu : "Nhan vien",
      gioiTinh : true,
}

let hocSinh = {
    hoTen : "Nguyen Van B",
    tuoi : 20,
    diaChi : "Ha Noi",
    lop : "12A1",
    diemTB : 8.5
}

let sanPham = {
      tenSP : "Iphone 14",
      gia : 30000000,
      hangSX : "Apple",
      namSX : 2022,
      tinhTrang : true
}

console.log(Number(sanPham.gia));

//Truy xuất giá trị (lấy giá trị/ get giá trị)
console.log(nhanVien.hoTen + 200);
console.log(hocSinh.diemTB);
console.log(sanPham.gia + 1000000);


let login = {
    username : "admin",
    password : "123456",
    isLogin : true
}

console.log(typeof login.username);
console.log(typeof login.password);
console.log(typeof login.isLogin);

// page.getByRole('textbox', { name: 'Username' }).fill(login.username);
// page.getByRole('textbox', { name: 'Password' }).fill(login.password);