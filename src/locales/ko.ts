import { privateInfo } from '@/config/private';
import type { TimelineEntry } from '@/types/locale.types';

const name = privateInfo.name.ko;

// 주의: `as const`를 붙이지 않는다(en.ts 타입 에러 방지).
export const ko = {
  meta: {
    title: `${name} 포트폴리오`,
    description: `감각적으로 논리를 펼치는 디자이너 ${name}의 포트폴리오`,
  },
  nav: { about: 'About', project: 'Project', contact: 'Contact' },
  language: { ko: 'KO', en: 'EN', label: '언어 선택' },
  hero: {
    name: privateInfo.heroName,
    title: 'Portfolio',
    scrollHint: '아래로 내려보세요',
  },
  about: {
    decoration: 'About',
    // 강조어 앞 / 강조어 / 강조어 뒤. 줄바꿈은 \n
    headline: { before: '감각적으로 ', highlight: '논리', after: ` 를 펼치는\n디자이너 ${name}입니다.` },
    keywords: ['UX·UI', 'User Research', 'BX', 'Space Design'],
    sections: {
      information: {
        label: 'INFORMATION',
        // 생년월일·연락처는 개인정보(privateInfo)에서. 연락처는 AboutSection에서 이어 붙인다
        lines: [privateInfo.birth.ko],
      },
      education: {
        label: 'EDUCATION',
        items: privateInfo.education.ko as TimelineEntry[],
      },
      award: {
        label: 'AWARD',
        items: [
          {
            date: '2025.02',
            content: 'UMC 7th DEMO DAY 최우수상 수상',
            detail: '따따_위치기반 추억기록 서비스 / Designer',
          },
          {
            date: '2025.07',
            content: 'UMC 8th UMC HACKATHON 대상 수상',
            detail: '베프_누구에게나 열린 일자리, 베프와 함께 / Designer',
          },
        ] as TimelineEntry[],
      },
      experience: {
        label: 'EXPERIENCE',
        items: [
          { date: '2024.09 ~ 2025.02', content: 'UMC(University MakeUs Challenge) 7th 동아리 / Designer' },
          { date: '2025.03 ~ 2025.08', content: 'UMC(University MakeUs Challenge) 8th 동아리 / Designer' },
        ] as TimelineEntry[],
      },
      certificate: {
        label: 'CERTIFICATE',
        // TODO: 시안의 임시 값(2026.00, 0급). 실제 취득일·등급으로 바꾸기
        items: [{ date: '2026.00', content: 'GTQi 그래픽 기술자격 0급' }] as TimelineEntry[],
      },
      tool: { label: 'TOOL' },
    },
  },
  project: {
    decoration: 'Project',
    all: 'ALL',
    empty: '아직 올라온 프로젝트가 없어요.',
  },
  detail: { back: '목록으로', notFound: '프로젝트를 찾을 수 없어요.' },
  contact: {
    title: 'Contact',
    description: '프로젝트 제안이나 협업 문의는 메일로 보내 주세요.',
    emailLabel: 'Email',
  },
};
