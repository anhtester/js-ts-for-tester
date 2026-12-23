async function test1() {
  console.log('A');

  await new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });

  console.log('B');
}

async function test2() {
  console.log('C');

  await test1();

  console.log('D');
}

test2();

console.log('E');
