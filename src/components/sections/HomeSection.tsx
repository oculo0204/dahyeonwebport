import { HeroTitle, ScrollIndicator } from '@/components/common';
import { siteConfig } from '@/config/site.config';
import { scrollToSection } from '@/hooks/useActiveSection';
import type { Locale } from '@/types/locale.types';

interface HomeSectionProps {
  t: Locale;
}

/** Home — 브라우저 높이만큼(시안 1080, 최소 700). 헤더(고정) 자리 · 히어로(가운데) · 스크롤 안내(아래, padding-bottom 35) */
export default function HomeSection({ t }: HomeSectionProps) {
  return (
    <section
      id="home"
      className="flex h-svh min-h-[700px] flex-col items-center justify-between pt-[102px] pb-[35px] max-xl:min-h-[360px] max-xl:pt-[82px] max-md:pt-[60px] max-md:pb-ds-lg">
      <div aria-hidden="true" />
      <HeroTitle year={siteConfig.heroYear} name={t.hero.name} title={t.hero.title} />
      <ScrollIndicator label={t.hero.scrollHint} onClick={() => scrollToSection('about')} />
    </section>
  );
}
