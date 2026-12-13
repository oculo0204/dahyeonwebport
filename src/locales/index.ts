import type { Locale, LocaleCode } from '@/types/locale.types';
import { en } from './en';
import { ko } from './ko';

export const locales: Record<LocaleCode, Locale> = { ko, en };

/** 프로젝트 글처럼 { ko, en } 형태의 값에서 현재 언어 값을 고른다. en이 비어 있으면 ko. */
export function pickLocalized(text: { ko: string; en: string | null }, locale: LocaleCode): string {
  return locale === 'en' && text.en ? text.en : text.ko;
}
