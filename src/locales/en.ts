import { privateInfo } from '@/config/private';
import type { Locale } from '@/types/locale.types';

const name = privateInfo.name.en;

export const en: Locale = {
  meta: {
    title: `${name} Portfolio`,
    description: `Portfolio of ${name}, a designer who unfolds logic through sensibility`, // TODO: 번역 확인
  },
  nav: { about: 'About', project: 'Project', contact: 'Contact' },
  language: { ko: 'KO', en: 'EN', label: 'Language' },
  hero: {
    name: privateInfo.heroName,
    title: 'Portfolio',
    scrollHint: 'Scroll down',
  },
  about: {
    decoration: 'About',
    // TODO: 번역 확인
    headline: { before: 'A designer who unfolds ', highlight: 'logic', after: '\nwith a sensory touch.' },
    keywords: ['UX·UI', 'User Research', 'BX', 'Space Design'],
    sections: {
      information: {
        label: 'INFORMATION',
        lines: [privateInfo.birth.en],
      },
      education: {
        label: 'EDUCATION',
        items: privateInfo.education.en,
      },
      award: {
        label: 'AWARD',
        items: [
          {
            date: '2025.02',
            content: 'Grand Prize, UMC 7th DEMO DAY', // TODO: 번역 확인 (최우수상)
            detail: 'Ttatta — location-based memory service / Designer',
          },
          {
            date: '2025.07',
            content: 'First Prize, UMC 8th HACKATHON',
            detail: 'Bef — jobs open to everyone, together with Bef / Designer', // TODO: 번역 확인
          },
        ],
      },
      experience: {
        label: 'EXPERIENCE',
        items: [
          { date: '2024.09 ~ 2025.02', content: 'UMC (University MakeUs Challenge) 7th club / Designer' },
          { date: '2025.03 ~ 2025.08', content: 'UMC (University MakeUs Challenge) 8th club / Designer' },
        ],
      },
      certificate: {
        label: 'CERTIFICATE',
        items: [{ date: '2026.00', content: 'GTQi Graphic Technology Qualification, Level 0' }],
      },
      tool: { label: 'TOOL' },
    },
  },
  project: {
    decoration: 'Project',
    all: 'ALL',
    empty: 'No projects yet.',
  },
  detail: { back: 'Back to projects', notFound: 'Project not found.' },
  contact: {
    title: 'Contact',
    description: 'For project proposals or collaboration, please send an email.',
    emailLabel: 'Email',
  },
};
