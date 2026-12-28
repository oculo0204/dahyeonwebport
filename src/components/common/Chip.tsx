import clsx from 'clsx';
import { pillBase, pillHover } from './pillHover';

interface ChipProps {
  label: string;
  active?: boolean;
  /** 있으면 누를 수 있는 필터 버튼, 없으면 표시용(키워드) */
  onClick?: () => void;
}

/** Filter Chip — padding 11/20, radius full, 1px 테두리, Body/L Medium. 호버하면 선택된 칩과 같은 분홍 스타일 */
export default function Chip({ label, active = false, onClick }: ChipProps) {
  const className = clsx(
    'inline-flex items-center rounded-full border px-ds-md py-[11px] text-body-lg max-md:px-ds-sm max-md:py-[8px] font-medium whitespace-nowrap',
    pillBase,
    active
      ? 'border-border-accent bg-bg-chip-active text-text-accent'
      : ['border-border-default text-text-secondary', pillHover],
    onClick && 'cursor-pointer',
  );

  if (!onClick) return <span className={className}>{label}</span>;

  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={className}>
      {label}
    </button>
  );
}
