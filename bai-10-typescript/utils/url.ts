export const BASE_URL: string = process.env.BASE_URL ?? 'https://crm.anhtester.com';
export const EXPECTED_TITLE: string = 'CRM - Anh Tester Demo - Login';

export function buildUrl(path: string): string {
  return `${BASE_URL}${path}`;
}
