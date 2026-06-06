export function formatDate(value: Date | string, locale = 'vi-VN') {
  return new Intl.DateTimeFormat(locale).format(new Date(value))
}
