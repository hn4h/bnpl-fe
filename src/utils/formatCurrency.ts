export function formatCurrency(value: number, locale = 'vi-VN', currency = 'VND') {
  return new Intl.NumberFormat(locale, {
    currency,
    style: 'currency',
  }).format(value)
}
