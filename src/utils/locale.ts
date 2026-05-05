export type Locale = 'en' | 'ar';
const arabicIndicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const westernDigits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
export function toArabicIndic(value: string): string {
  return value.replace(/[0-9]/g, (d) => arabicIndicDigits[parseInt(d, 10)]);
}
export function toWestern(value: string): string {
  return value.replace(/[٠-٩]/g, (d) => {
    const idx = arabicIndicDigits.indexOf(d);
    return idx >= 0 ? westernDigits[idx] : d;
  });
}
export function parseAmount(value: string | null | undefined): number | null {
  if (!value || value.trim() === '' || value === '—' || value === '–' || value === '-') return null;
  let clean = toWestern(value)
    .replace(/[^0-9.,\-]/g, '')
    .replace(/−/g, '-')
    .trim();
  if (clean.includes(',') && clean.includes('.')) {
    const lastComma = clean.lastIndexOf(',');
    const lastDot = clean.lastIndexOf('.');
    if (lastComma > lastDot) {
      clean = clean.replace(/\./g, '').replace(',', '.');
    } else {
      clean = clean.replace(/,/g, '');
    }
  } else if (clean.includes(',')) {
    const parts = clean.split(',');
    if (parts.length === 2 && parts[1].length <= 2) {
      clean = clean.replace(',', '.');
    } else {
      clean = clean.replace(/,/g, '');
    }
  }
  const parsed = parseFloat(clean);
  return isNaN(parsed) ? null : parsed;
}
export function formatAmount(value: number | null | undefined, locale: Locale, currency = 'SAR'): string {
  if (value === null || value === undefined) return '—';
  const formatted = value.toFixed(2);
  if (locale === 'ar') {
    return `${toArabicIndic(formatted)} ${currency}`;
  }
  return `${formatted} ${currency}`;
}
export function parseDate(value: string | null | undefined): string | null {
  if (!value || value.trim() === '') return null;
  const clean = toWestern(value).replace(/[^0-9\/\-]/g, '');
  const parts = clean.split(/[\/\-]/);
  if (parts.length !== 3) return null;
  let year: string, month: string, day: string;
  if (parts[0].length === 4) {
    [year, month, day] = parts;
  } else {
    [day, month, year] = parts;
  }
  const parsed = `${year.padStart(4, '0')}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(parsed)) return null;
  return parsed;
}
export function formatDate(value: string | null | undefined, locale: Locale): string {
  if (!value) return '—';
  const date = new Date(value);
  if (isNaN(date.getTime())) return value;
  const year = date.getFullYear().toString();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const formatted = `${year}/${month}/${day}`;
  return locale === 'ar' ? toArabicIndic(formatted) : formatted;
}
export function selectLocalizedField<T extends Record<string, any>>(
  record: T,
  enField: keyof T,
  arField: keyof T,
  locale: Locale
): string {
  const value = locale === 'ar' ? record[arField] : record[enField];
  return value ? String(value) : '';
}