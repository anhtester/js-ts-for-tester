// Named export: đặt chữ export trước thứ muốn cho file khác dùng
export const BASE_URL = process.env.BASE_URL ?? 'https://crm.anhtester.com';
export const EXPECTED_TITLE = 'Perfex CRM | Anh Tester Demo - Login';

export function buildUrl(path) {
  return `${BASE_URL}${path}`;
}

// Không có export: chỉ dùng được bên trong file này
const note = 'ghi chú nội bộ';
