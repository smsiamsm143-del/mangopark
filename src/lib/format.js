export function formatTaka(priceCents) {
  return `৳${(priceCents / 100).toLocaleString('bn-BD')}`;
}

const QUALITY_LABELS = { premium: 'Premium', standard: 'Standard', economy: 'Economy' };

export function formatOrderItemLine(item) {
  const unit = item.unitLabelSnapshot ? ` ${item.unitLabelSnapshot}` : '';
  const quality = item.qualitySnapshot ? ` (${QUALITY_LABELS[item.qualitySnapshot] || item.qualitySnapshot})` : '';
  return `${item.productNameSnapshot} × ${item.quantity}${unit}${quality}`;
}
