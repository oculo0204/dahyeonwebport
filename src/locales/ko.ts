import { privateInfo } from '@/config/private';
import type { TimelineEntry } from '@/types/locale.types';

const name = privateInfo.name.ko;

// 주의: `as const`를 붙이지 않는다(en.ts 타입 에러 방지).
export const ko = {
  meta: {
    title: `${name} 포트폴리오`,
    description: `${name}의 디자인 포트폴리오`,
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
    // 헤드라인·키워드·이력·툴은 개인정보 파일(private.json / GitHub Secret)에서 온다
    headline: privateInfo.headline.ko,
    keywords: privateInfo.keywords,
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
        items: privateInfo.award.ko as TimelineEntry[],
      },
      experience: {
        label: 'EXPERIENCE',
        items: privateInfo.experience.ko as TimelineEntry[],
      },
      certificate: {
        label: 'CERTIFICATE',
        items: privateInfo.certificate.ko as TimelineEntry[],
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
