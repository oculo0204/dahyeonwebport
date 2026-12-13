import { lazy, Suspense } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import MainPage from '@/pages/main/MainPage';
import ProjectDetailPage from '@/pages/project/ProjectDetailPage';
import App from './App';

// 개발 서버에서만 여는 공통 컴포넌트 미리보기 (빌드 결과물에는 포함되지 않음)
const ComponentsPreview = import.meta.env.DEV ? lazy(() => import('@/pages/dev/ComponentsPreview')) : null;

const devRoutes: RouteObject[] = ComponentsPreview
  ? [
      {
        path: '/dev/components',
        element: (
          <Suspense>
            <ComponentsPreview />
          </Suspense>
        ),
      },
    ]
  : [];

// 배포 경로(/저장소이름/)와 맞춘다. 개발 서버에서는 '/'
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export const router = createBrowserRouter(
  [
    {
      element: <App />,
      children: [
        {
          path: '/',
          element: <MainPage />,
        },
        {
          path: '/projects/:slug',
          element: <ProjectDetailPage />,
        },
        ...devRoutes,
      ],
    },
  ],
  { basename },
);
