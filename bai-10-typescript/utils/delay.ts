// Giả lập một việc tốn thời gian. Chép nguyên, chưa cần hiểu bên trong
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
