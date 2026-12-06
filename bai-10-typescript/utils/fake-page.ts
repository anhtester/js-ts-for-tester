import type { FakePage } from '../types.ts';

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createFakePage(): FakePage {
  return {
    async goto(url) {
      await delay(100);
      console.log(`[fake] goto ${url}`);
    },
    async fill(label, value) {
      await delay(100);
      // Không in giá trị của ô Password ra log
      console.log(`[fake] fill "${label}" = ${label === 'Password' ? '***' : value}`);
    },
    async click(name) {
      await delay(100);
      console.log(`[fake] click "${name}"`);
    },
    async title() {
      await delay(100);
      return 'Perfex CRM | Anh Tester Demo - Login';
    },
  };
}
