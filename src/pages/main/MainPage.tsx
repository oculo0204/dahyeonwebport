import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AboutSection from '@/components/sections/AboutSection';
import ContactSection from '@/components/sections/ContactSection';
import HomeSection from '@/components/sections/HomeSection';
import ProjectSection from '@/components/sections/ProjectSection';
import { SECTION_IDS } from '@/components/sections/sectionIds';
import SiteHeader from '@/components/sections/SiteHeader';
import { scrollToSection, useActiveSection } from '@/hooks/useActiveSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useHomeSnap } from '@/hooks/useHomeSnap';
import { useT } from '@/hooks/useT';
import { useLocaleStore } from '@/stores/localeStore';

/** 메인 원페이지: Home · About · Project · Contact. 헤더는 맨 위에 하나만 고정 */
export default function MainPage() {
  const t = useT();
  const locale = useLocaleStore((s) => s.locale);
  const active = useActiveSection(SECTION_IDS);
  const location = useLocation();
  const navigate = useNavigate();
  useDocumentTitle(t.meta.title);
  // 첫 화면에서 살짝 스크롤하면 About까지 쓱 내려가고, About 맨 위에서 올리면 첫 화면으로
  useHomeSnap('home', 'about');

  // 상세 페이지의 메뉴·로고에서 넘어오면(state.scrollTo) 해당 섹션으로 이동하고 state를 비운다
  const scrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo;
  useEffect(() => {
    if (!scrollTo) return;
    requestAnimationFrame(() => scrollToSection(scrollTo));
    navigate('.', { replace: true, state: null, preventScrollReset: true });
  }, [scrollTo, navigate]);

  // 가로 넘침은 화면 전체 폭에서만 자른다(1920 경계에서 글로우가 잘려 선이 생기지 않게)
  return (
    <div className="relative overflow-x-clip">
      <SiteHeader activeSection={active} onNavigate={scrollToSection} onLogoClick={() => scrollToSection('home')} />
      <main className="mx-auto max-w-page">
        <HomeSection t={t} />
        <AboutSection t={t} />
        <ProjectSection t={t} locale={locale} />
        <ContactSection t={t} />
      </main>
    </div>
  );
}
