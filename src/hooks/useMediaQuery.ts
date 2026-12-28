import { useSyncExternalStore } from 'react';

/** CSS 미디어쿼리가 맞는지 실시간으로 알려 준다(화면 크기·회전이 바뀌면 다시 그린다) */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * 프로젝트 목록 한 페이지에 보여 줄 개수.
 * PC(1280 이상) 6개(3열×2) · 태블릿(768~1279) 4개(2열×2) · 모바일(768 미만) 3개(1열)
 */
export function useProjectsPerPage(): number {
  const isDesktop = useMediaQuery('(width >= 80rem)');
  const isTablet = useMediaQuery('(width >= 48rem)');
  if (isDesktop) return 6;
  if (isTablet) return 4;
  return 3;
}
