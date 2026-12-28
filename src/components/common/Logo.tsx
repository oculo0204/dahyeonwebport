import clsx from 'clsx';
import LogoSvg from '@/assets/icons/logo.svg?react';

interface LogoProps {
  /** 스크린리더용 이름 (언어 파일에서 넘긴다) */
  label?: string;
  className?: string;
}

/** Logo — 105×62, icon/default. 오른쪽 작은 반짝이(두 번째 path)에만 Glow */
export default function Logo({ label, className }: LogoProps) {
  return (
    <LogoSvg
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={clsx(
        'h-[62px] w-[105px] shrink-0 text-icon-default max-md:h-[36px] max-md:w-[61px] [&>path:nth-of-type(2)]:drop-shadow-glow',
        className,
      )}
    />
  );
}
