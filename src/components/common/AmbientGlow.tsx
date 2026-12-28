import clsx from 'clsx';

interface AmbientGlowProps {
  /** 위치는 부모에서 지정한다(예: 'left-[342px] top-[579px]') */
  className?: string;
}

/** Background/Ambient Glow — 지름 1236 원, progress → glow 방사형 그라데이션, blur 250, opacity 0.35 */
export default function AmbientGlow({ className }: AmbientGlowProps) {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        'pointer-events-none absolute size-[1236px] rounded-full bg-[radial-gradient(var(--color-bg-progress),var(--color-accent-glow))] opacity-35 blur-[250px]',
        className,
      )}
    />
  );
}
