import { create } from 'zustand';
import { siteConfig } from '@/config/site.config';
import type { LocaleCode } from '@/types/locale.types';

const STORAGE_KEY = 'locale';

function isLocale(value: unknown): value is LocaleCode {
  return value === 'ko' || value === 'en';
}

/** 저장된 선택 → 브라우저 언어(ko로 시작하면 한국어, 아니면 영어) → 기본 언어 순서로 정한다. */
function detectInitialLocale(): LocaleCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // localStorage를 쓸 수 없는 환경
  }
  if (typeof navigator !== 'undefined' && navigator.language) {
    return navigator.language.toLowerCase().startsWith('ko') ? 'ko' : 'en';
  }
  return siteConfig.defaultLocale;
}

interface LocaleState {
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
}

export const useLocaleStore = create<LocaleState>((set) => ({
  locale: detectInitialLocale(),
  setLocale: (locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // 저장 실패는 무시(이번 방문에서만 유지)
    }
    set({ locale });
  },
}));
