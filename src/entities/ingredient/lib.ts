import { differenceInDays, parseISO } from 'date-fns';

export type ExpiryStatus = 'expired' | 'danger' | 'warning' | 'safe' | 'none';

export function getExpiryStatus(expiryDate: string | null): ExpiryStatus {
  if (!expiryDate) return 'none';

  const diff = differenceInDays(parseISO(expiryDate), new Date());

  if (diff < 0) return 'expired';
  if (diff <= 1) return 'danger';
  if (diff <= 3) return 'warning';
  return 'safe';
}

export function getExpiryLabel(expiryDate: string | null): string {
  if (!expiryDate) return '';

  const diff = differenceInDays(parseISO(expiryDate), new Date());

  if (diff < 0) return `D+${Math.abs(diff)}`;
  if (diff === 0) return 'D-Day';
  return `D-${diff}`;
}

export function formatQuantity(quantity: number, unit: string | null): string {
  const display = Number.isInteger(quantity)
    ? quantity.toString()
    : quantity.toFixed(1);
  return `${display}${unit ?? '개'}`;
}
