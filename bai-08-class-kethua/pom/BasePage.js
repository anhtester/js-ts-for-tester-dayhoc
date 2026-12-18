// "export": cho phép file khác lấy class này
export class BasePage {
  open() {
    console.log('Mở trang web');
  }

  fill(field, value) {
    console.log(`Nhập "${value}" vào ô ${field}`);
  }

  click(button) {
    console.log(`Click nút ${button}`);
  }

  // Hàm có trả về
  getTitle() {
    return 'Trang đăng nhập';
  }
}
