class TestAccount {
  // Field riêng: tên bắt đầu bằng #, phải khai báo ở đầu class
  #password = "1234567"; //Nằm trong DB
  email;
  url;

  constructor(email) {
    this.email = email;
    this.#password = this.#password ?? '123456';
  }

  // Bên ngoài chỉ hỏi được "đã có mật khẩu chưa", không đọc được giá trị
  hasPassword(checkPassword) {
      console.log(this.#password);
      console.log(checkPassword);
      return this.#password == checkPassword;
  }
}

const account = new TestAccount('admin@example.com');

console.log(account);
console.log(account.hasPassword("1234567"));
//console.log(account.password);
console.log(account.email);

console.log("================================")

class TestConfig {
  #timeout;

  constructor(timeout) {
    this.#timeout = timeout;
  }

  // Getter: bên ngoài ĐỌC như một thuộc tính, không có ()
  get getTimeout() {
    return this.#timeout + 10000;
  }

  // Setter: bên ngoài GÁN như một thuộc tính, nhưng class được kiểm giá trị trước khi nhận
  set setTimeout(value) {
    if (typeof value !== 'number' || value <= 0) {
      console.log(`Bỏ qua timeout không hợp lệ: ${value}`);
      return;
    }
    this.#timeout = value;
  }
}

const config = new TestConfig(30000);
console.log(config.getTimeout);

config.setTimeout = 60000;
console.log(config.getTimeout);

config.setTimeout = -5; //Gọi hàm set
config.setTimeout = '10s'; //Gọi hàm set
console.log(config.getTimeout); //Gọi hàm get

console.log(config);