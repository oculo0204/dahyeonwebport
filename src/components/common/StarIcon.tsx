import clsx from 'clsx';
import StarSvg from '@/assets/icons/star.svg?react';

interface StarIconProps {
  className?: string;
}

/** Icon/Star — 기본 12×14, icon/accent + Glow */
export default function StarIcon({ className }: StarIconProps) {
  return (
    <StarSvg
      aria-hidden="true"
      className={clsx('h-[14px] w-[12px] shrink-0 text-icon-accent drop-shadow-glow', className)}
    />
  );
}
