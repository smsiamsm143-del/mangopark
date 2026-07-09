export function formatTaka(priceCents) {
  return `৳${(priceCents / 100).toLocaleString('bn-BD')}`;
}
