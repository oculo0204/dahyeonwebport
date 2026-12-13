import { Header, LanguageToggle } from '@/components/common';
import { useT } from '@/hooks/useT';
import { useLocaleStore } from '@/stores/localeStore';
import { NAV_SECTION_IDS } from './sectionIds';

interface SiteHeaderProps {
  activeSection: string | null;
  onNavigate: (id: string) => void;
  onLogoClick: () => void;
}

/** 모든 페이지 맨 위에 고정되는 헤더(메뉴 + 언어 전환). 배경은 디자인 미정이라 투명 */
export default function SiteHeader({ activeSection, onNavigate, onLogoClick }: SiteHeaderProps) {
  const t = useT();
  const { locale, setLocale } = useLocaleStore();
  const items = NAV_SECTION_IDS.map((id) => ({ id, label: t.nav[id] }));

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <Header
        className="mx-auto max-w-page"
        activeSection={activeSection}
        items={items}
        onNavigate={onNavigate}
        onLogoClick={onLogoClick}
        logoLabel={t.meta.title}
        rightSlot={<LanguageToggle locale={locale} onChange={setLocale} labels={t.language} />}
      />
    </div>
  );
}
