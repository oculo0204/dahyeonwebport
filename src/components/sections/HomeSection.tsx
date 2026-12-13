import { HeroTitle, ScrollIndicator } from '@/components/common';
import { siteConfig } from '@/config/site.config';
import { scrollToSection } from '@/hooks/useActiveSection';
import type { Locale } from '@/types/locale.types';

interface HomeSectionProps {
  t: Locale;
}

/** Home — 1920×1080. 헤더(고정) 자리 · 히어로(가운데) · 스크롤 안내(아래, padding-bottom 35) */
export default function HomeSection({ t }: HomeSectionProps) {
  return (
    <section id="home" className="flex h-[1080px] flex-col items-center justify-between pt-[102px] pb-[35px]">
      <div aria-hidden="true" />
      <HeroTitle year={siteConfig.heroYear} name={t.hero.name} title={t.hero.title} />
      <ScrollIndicator label={t.hero.scrollHint} onClick={() => scrollToSection('about')} />
    </section>
  );
}
