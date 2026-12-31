import type { TranslationKey } from './i18n';

export const TIMER_MINUTES = [5, 15, 30, 45, 60, 120, 180, 300, 480] as const;

export type TimerMinutes = (typeof TIMER_MINUTES)[number];

export function timerLabelKey(minutes: number): TranslationKey {
  return `timer-${minutes}` as TranslationKey;
}
