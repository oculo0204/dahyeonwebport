import { Header, LanguageToggle } from '@/components/common';
import { useT } from '@/hooks/useT';
import { useLocaleStore } from '@/stores/localeStore';
import { NAV_SECTION_IDS } from './sectionIds';

interface SiteHeaderProps {
  activeSection: string | null;
  onNavigate: (id: string) => void;
  onLogoClick: () => void;
}

/** 모든 페이지 맨 위에 고정되는 헤더(메뉴 + 언어 전환). 불투명한 검은 배경 */
export default function SiteHeader({ activeSection, onNavigate, onLogoClick }: SiteHeaderProps) {
  const t = useT();
  const { locale, setLocale } = useLocaleStore();
  const items = NAV_SECTION_IDS.map((id) => ({ id, label: t.nav[id] }));

  // 헤더 아래 내용이 비치지 않게 불투명한 검은(bg/page) 배경
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-bg-page">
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
