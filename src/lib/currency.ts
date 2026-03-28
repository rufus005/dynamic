export function formatPrice(amount: number | string): string {
  return `${amount}`.replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1,");
}
