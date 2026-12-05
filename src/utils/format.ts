import { Language } from '../types';

export function formatPrice(amount: number, lang: Language): string {
  const formatted = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (lang === 'uz') return `${formatted} so‘m`;
  if (lang === 'ru') return `${formatted} сум`;
  return `${formatted} UZS`;
}

export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
