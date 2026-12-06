class TestCase {
  constructor(id, title) {
    this.id = id;
    this.title = title;
    this.status = 'not-run'; // giá trị mặc định, không cần truyền vào
  }

  markPassed() {
    this.status = 'passed';
  }

  markFailed() {
    this.status = 'failed';
  }

  summary() {
    return `[${this.status}] ${this.id} - ${this.title}`;
  }
}

const tc01 = new TestCase('TC01', 'Mở trang đăng nhập');
const tc02 = new TestCase('TC02', 'Đăng nhập bằng tài khoản Admin');
const tc03 = new TestCase('TC03', 'Đăng nhập sai mật khẩu');

tc01.markPassed();
tc02.markPassed();
tc03.markFailed();

for (const testCase of [tc01, tc02, tc03]) {
  console.log(testCase.summary());
}
