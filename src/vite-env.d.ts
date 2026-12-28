/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

// 패키지가 내보내는 CSS(확장자 없는 경로)를 side-effect import로 쓸 수 있게 선언
declare module 'swiper/css';
declare module 'swiper/css/pagination';
