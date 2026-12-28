import { useEffect } from 'react';

/** 페이지별 문서 제목(탭 이름) */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
