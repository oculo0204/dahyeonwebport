/** 원페이지 섹션 id. 언어와 상관없이 고정 */
export const SECTION_IDS = ['home', 'about', 'project', 'contact'] as const;
export type SectionId = (typeof SECTION_IDS)[number];

/** 메뉴에 나오는 섹션 */
export const NAV_SECTION_IDS = ['about', 'project', 'contact'] as const;

/** 고정 헤더 높이(padding 20 + 로고 62 + 20). 섹션 위쪽 여백 계산에 쓴다 */
export const HEADER_HEIGHT = 102;
