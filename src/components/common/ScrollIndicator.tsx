import ChevronSvg from '@/assets/icons/chevron.svg?react';

interface ScrollIndicatorProps {
  label: string;
  onClick?: () => void;
}

/** Scroll Indicator — 안내 문구 + 겹친 쉐브론 2개(두 번째가 20px 아래) */
export default function ScrollIndicator({ label, onClick }: ScrollIndicatorProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex cursor-pointer flex-col items-center gap-[26px] max-md:gap-ds-sm">
      <span className="text-caption font-light text-text-secondary">{label}</span>
      <span
        aria-hidden="true"
        className="relative h-[43px] w-[174px] text-border-default max-md:h-[30px] max-md:w-[120px]">
        <ChevronSvg className="absolute top-0 left-0 h-[23px] w-[174px] opacity-50 max-md:h-[16px] max-md:w-[120px]" />
        <ChevronSvg className="absolute top-[20px] left-0 h-[23px] w-[174px] opacity-80 max-md:top-[14px] max-md:h-[16px] max-md:w-[120px]" />
      </span>
    </button>
  );
}
