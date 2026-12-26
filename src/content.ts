import { en, type Copy } from './i18n/en';
import { de } from './i18n/de';
import type { Locale } from './i18n/shared';
export * from './i18n/shared';
export const copy: Record<Locale, Copy> = { en, de };
