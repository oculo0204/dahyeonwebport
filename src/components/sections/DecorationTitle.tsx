import clsx from 'clsx';

interface DecorationTitleProps {
  text: string;
  /** 위치·투명도는 섹션에서 지정한다 */
  className?: string;
}

/** 섹션 배경 장식 타이틀 — Display/Script, text/secondary. 스크린리더에는 숨긴다 */
export default function DecorationTitle({ text, className }: DecorationTitleProps) {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        'pointer-events-none absolute font-script text-display-script whitespace-nowrap text-text-secondary select-none',
        className,
      )}>
      {text}
    </span>
  );
}
