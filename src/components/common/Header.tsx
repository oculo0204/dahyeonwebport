import type { ReactNode } from 'react';
import clsx from 'clsx';
import Logo from './Logo';
import NavItem from './NavItem';

export interface HeaderNavItem {
  id: string;
  label: string;
}

interface HeaderProps {
  /** 현재 보이는 섹션 id. 없으면 어떤 메뉴도 active가 아니다(Home) */
  activeSection?: string | null;
  items: HeaderNavItem[];
  onNavigate: (id: string) => void;
  onLogoClick?: () => void;
  logoLabel?: string;
  /** 오른쪽 105px 자리 (언어 전환 토글 등). 비워 두면 메뉴가 정가운데 오도록 빈 자리만 둔다 */
  rightSlot?: ReactNode;
  className?: string;
}

/** GNB — 왼쪽 로고, 가운데 메뉴(gap 120, 아래 정렬), 오른쪽 105px 자리 */
export default function Header({
  activeSection = null,
  items,
  onNavigate,
  onLogoClick,
  logoLabel,
  rightSlot,
  className,
}: HeaderProps) {
  return (
    <header
      className={clsx(
        'flex w-full items-center justify-between px-[90px] py-ds-md max-xl:px-ds-lg max-xl:py-ds-xs max-md:px-ds-md',
        className,
      )}>
      <button type="button" onClick={onLogoClick} className="cursor-pointer" aria-label={logoLabel}>
        <Logo />
      </button>
      <nav>
        <ul className="flex items-end gap-ds-2xl max-xl:gap-ds-xl max-md:gap-ds-md">
          {items.map((item) => (
            <li key={item.id}>
              <NavItem label={item.label} active={activeSection === item.id} onClick={() => onNavigate(item.id)} />
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex w-[105px] justify-end max-md:w-auto">{rightSlot}</div>
    </header>
  );
}
