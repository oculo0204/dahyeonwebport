import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import tailwindcss from '@tailwindcss/vite';
import svgr from 'vite-plugin-svgr';
import siteJson from './site.config.json';

// GitHub Pages 경로: 저장소 이름이 '아이디.github.io'가 아니면 /저장소이름/ 아래에서 열린다
// Actions에서는 지금 저장소 이름(GITHUB_REPOSITORY)을 쓴다. 복사해 간 저장소에서도 그대로 동작한다
function getPagesBase(mode: string) {
  const { GITHUB_REPOSITORY = '' } = loadEnv(mode, '.', 'GITHUB_REPOSITORY');
  const repo = GITHUB_REPOSITORY.split('/')[1] || siteJson.github.repo;
  return repo.endsWith('.github.io') ? '/' : `/${repo}/`;
}

export default defineConfig(({ command, mode }) => ({
  // 개발 서버는 / 그대로, 배포 빌드만 Pages 경로
  base: command === 'build' ? getPagesBase(mode) : '/',
  plugins: [react(), nodePolyfills(), tailwindcss(), svgr()],
  resolve: {
    // tsconfig.app.json의 paths와 같게 유지한다. (@types/* 별칭은 쓰지 않는다 — 타입은 @/types/...)
    alias: [
      { find: '@api', replacement: '/src/api' },
      { find: '@components', replacement: '/src/components' },
      { find: '@hooks', replacement: '/src/hooks' },
      { find: '@pages', replacement: '/src/pages' },
      { find: '@stores', replacement: '/src/stores' },
      { find: '@utils', replacement: '/src/utils' },
      { find: '@styles', replacement: '/src/styles' },
      { find: '@assets', replacement: '/src/assets' },
      { find: '@public', replacement: '/public' },
      { find: '@', replacement: '/src' },
    ],
  },
  optimizeDeps: {
    esbuildOptions: {
      define: {
        global: 'globalThis',
      },
    },
  },
  build: {
    minify: 'esbuild', // JS, CSS 압축 모두 esbuild 사용
    cssMinify: true, // 간단 true 혹은 'esbuild' 권장
    sourcemap: false, // 필요시 켤 수 있음
    rollupOptions: {
      output: {
        manualChunks: {}, // 코드 분할 설정 (필요시)
      },
    },
  },
}));
