import shared from '../../site.config.json';
import { privateInfo } from './private';

/**
 * 언어와 무관한 사이트 설정.
 * GitHub 정보·카테고리는 루트 site.config.json 하나에서 읽는다(빌드 스크립트·Vite와 공용).
 * 여기 넣은 값은 공개 저장소와 사이트에 그대로 공개된다.
 */
export const siteConfig = {
  ...shared,
  defaultLocale: 'ko',
  locales: ['ko', 'en'],
  // 연락처는 개인정보라 private.json(또는 GitHub Secret)에서 읽는다
  contact: privateInfo.contact,
  // About 배경 인물 사진. 파일을 받으면 src/assets/images/에 넣고 import해서 넣는다. 없으면 회색 그라데이션
  aboutPhotoUrl: null as string | null,
  links: [] as { label: string; url: string }[], // SNS 등
  // About > TOOL 숙련도. 툴 이름은 번역하지 않는다.
  skills: [
    { name: 'Figma', value: 100 },
    { name: 'Notion', value: 85 },
    { name: 'Illustrator', value: 60 },
    { name: 'Photoshop', value: 50 },
    { name: 'Blender', value: 50 },
  ] as { name: string; value: number }[],
  heroYear: '2026',
} as const;

export type Category = (typeof shared.categories)[number];
