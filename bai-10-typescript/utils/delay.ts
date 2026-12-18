// Giả lập thao tác tốn thời gian, trả về Promise
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
