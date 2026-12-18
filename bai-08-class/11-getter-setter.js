class TestConfig {
  #timeout;

  constructor(timeout) {
    this.#timeout = timeout;
  }

  // Getter: bên ngoài ĐỌC như một thuộc tính, không có ()
  get timeout() {
    return this.#timeout;
  }

  // Setter: bên ngoài GÁN như một thuộc tính, nhưng class được kiểm giá trị trước khi nhận
  set timeout(value) {
    if (typeof value !== 'number' || value <= 0) {
      console.log(`Bỏ qua timeout không hợp lệ: ${value}`);
      return;
    }
    this.#timeout = value;
  }
}

const config = new TestConfig(30000);
console.log(config.timeout);

config.timeout = 60000;
console.log(config.timeout);

config.timeout = -5;
config.timeout = '10s';
console.log(config.timeout);

console.log(config);
