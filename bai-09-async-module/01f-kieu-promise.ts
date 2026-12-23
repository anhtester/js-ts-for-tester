// Hàm thường: ghi thẳng kiểu của kết quả
function multiply(a: number, b: number): number {
  return a * b;
}

// Hàm async: kiểu của kết quả nằm trong Promise<...>
async function getTotal(): Promise<number> {
  return 100;
}

// Hàm async không trả về gì: Promise<void>
async function run(): Promise<void> {
  const result = multiply(10, 20);
  const total = await getTotal();
  console.log(result, total);
}

run();
