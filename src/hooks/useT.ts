import { useEffect } from 'react';
import { locales } from '@/locales';
import { useLocaleStore } from '@/stores/localeStore';

/** 현재 언어의 문구 묶음. 섹션·페이지에서만 부르고, 공통 컴포넌트에는 props로 넘긴다. */
export function useT() {
  const locale = useLocaleStore((s) => s.locale);
  return locales[locale];
}

/** 언어가 바뀌면 <html lang>을 맞춘다. 앱 최상단에서 한 번만 부른다. (문서 제목은 페이지마다 useDocumentTitle) */
export function useDocumentLocale() {
  const locale = useLocaleStore((s) => s.locale);
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
}
