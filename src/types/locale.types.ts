import type { ko } from '@/locales/ko';

export type LocaleCode = 'ko' | 'en';

/** ko.ts를 기준으로 만든 문구 타입. en.ts는 이 타입을 만족해야 한다. */
export type Locale = typeof ko;

export interface TimelineEntry {
  date: string;
  content: string;
  detail?: string;
}
