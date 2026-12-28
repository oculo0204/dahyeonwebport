import clsx from 'clsx';
import StarIcon from './StarIcon';

interface NavItemProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

/** Nav Item — 위에 별, 아래 라벨. active면 별이 보이고 라벨이 accent */
export default function NavItem({ label, active = false, onClick }: NavItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'true' : undefined}
      className="flex h-[52px] cursor-pointer flex-col items-center gap-[3px] max-md:h-[40px]">
      <StarIcon className={clsx('transition-opacity duration-300', active ? 'opacity-100' : 'opacity-0')} />
      <span
        className={clsx(
          'font-display text-nav transition-colors duration-300',
          active ? 'text-text-accent' : 'text-text-primary hover:text-text-accent',
        )}>
        {label}
      </span>
    </button>
  );
}
