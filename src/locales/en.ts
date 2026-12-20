import { privateInfo } from '@/config/private';
import type { Locale } from '@/types/locale.types';

const name = privateInfo.name.en;

export const en: Locale = {
  meta: {
    title: `${name} Portfolio`,
    description: `Design portfolio of ${name}`,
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
    headline: privateInfo.headline.en,
    keywords: privateInfo.keywords,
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
        items: privateInfo.award.en,
      },
      experience: {
        label: 'EXPERIENCE',
        items: privateInfo.experience.en,
      },
      certificate: {
        label: 'CERTIFICATE',
        items: privateInfo.certificate.en,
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
