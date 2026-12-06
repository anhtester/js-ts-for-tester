export const BASE_URL: string = 'https://crm.anhtester.com';

export function buildUrl(path: string, baseUrl: string = BASE_URL): string {
  return `${baseUrl}${path}`;
}
