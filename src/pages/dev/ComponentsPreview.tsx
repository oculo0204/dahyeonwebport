import { useState } from 'react';
import {
  AboutHeadline,
  AmbientGlow,
  Chip,
  Header,
  HeroTitle,
  LanguageToggle,
  NavItem,
  ProjectCard,
  ScrollIndicator,
  SkillBar,
  Tag,
  TimelineItem,
} from '@/components/common';
import { siteConfig } from '@/config/site.config';
import { useT } from '@/hooks/useT';
import { useLocaleStore } from '@/stores/localeStore';
import type { Project } from '@/types/project.types';

// 개발용 미리보기 데이터 (실제 인물 정보 아님)
const previewProject: Project = {
  slug: 'preview',
  title: { ko: '미리보기 프로젝트', en: 'Preview project' },
  summary: { ko: '카드 레이아웃 확인용 한 줄 설명', en: 'One-line summary for checking the card' },
  body: { ko: '', en: null },
  categories: ['UX·UI'],
  tags: ['UX·UI', 'Character Design'],
  thumbnailUrl: null,
  order: null,
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
  discussionNumber: 0,
};

/** 공통 컴포넌트 미리보기 — 개발 서버에서만 /dev/components 로 열린다 */
export default function ComponentsPreview() {
  const t = useT();
  const { locale, setLocale } = useLocaleStore();
  const [active, setActive] = useState<string>('ALL');
  const [section, setSection] = useState<string | null>('about');
  const navItems = (['about', 'project', 'contact'] as const).map((id) => ({ id, label: t.nav[id] }));
  const { education, award } = t.about.sections;

  return (
    <div className="relative min-h-screen w-[1920px] overflow-hidden bg-bg-page pb-ds-2xl">
      <AmbientGlow className="top-[1400px] left-[342px]" />

      <Header
        activeSection={section}
        items={navItems}
        onNavigate={setSection}
        rightSlot={<LanguageToggle locale={locale} onChange={setLocale} labels={t.language} />}
      />

      <div className="relative flex flex-col gap-ds-xl px-[170px] pt-ds-xl">
        <section className="flex items-end gap-ds-lg">
          <NavItem label={t.nav.about} />
          <NavItem label={t.nav.about} active />
        </section>

        <section className="flex flex-col gap-ds-md">
          <div className="flex gap-ds-sm">
            <Chip label={t.project.all} active={active === 'ALL'} onClick={() => setActive('ALL')} />
            {siteConfig.categories.map((c) => (
              <Chip key={c} label={c} active={active === c} onClick={() => setActive(c)} />
            ))}
          </div>
          <div className="flex gap-ds-xs">
            <Tag label="UX·UI" />
            <Tag label="Character Design" />
          </div>
        </section>

        <ScrollIndicator label={t.hero.scrollHint} />

        <div className="flex gap-ds-2xl">
          <div className="flex flex-col gap-ds-2xl">
            <AboutHeadline {...t.about.headline} />
            <div className="flex flex-col items-start gap-ds-sm pl-ds-xs">
              {t.about.keywords.map((k) => (
                <Chip key={k} label={k} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-[12px]">
            {[...education.items, ...award.items].map((item) => (
              <TimelineItem key={item.date + item.content} {...item} />
            ))}
          </div>
          <div className="flex flex-col gap-ds-sm">
            {siteConfig.skills.map((s) => (
              <SkillBar key={s.name} skill={s.name} value={s.value} />
            ))}
          </div>
        </div>

        <ProjectCard project={previewProject} locale={locale} />

        <HeroTitle year={siteConfig.heroYear} name={t.hero.name} title={t.hero.title} />
      </div>
    </div>
  );
}
