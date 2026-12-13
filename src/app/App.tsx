import { Outlet, ScrollRestoration } from 'react-router-dom';
import { useDocumentLocale } from '@/hooks/useT';

export default function App() {
  useDocumentLocale();

  return (
    <>
      <Outlet />
      {/* 뒤로가기 때 스크롤 위치 복원, 새 페이지는 맨 위에서 시작 */}
      <ScrollRestoration />
    </>
  );
}
