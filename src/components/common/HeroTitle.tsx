interface HeroTitleProps {
  year: string;
  name: string;
  title: string;
}

/** Hero Title — 880×380 상자(× --hero-scale) 안에서 연도 · 이름(스크립트) · "Portfolio"를 절대 위치로 배치 */
export default function HeroTitle({ year, name, title }: HeroTitleProps) {
  return (
    <h1 className="relative h-[calc(380px*var(--hero-scale))] w-[calc(880px*var(--hero-scale))] shrink-0">
      <span className="absolute top-0 left-[calc(64px*var(--hero-scale))] font-display text-display-title text-text-secondary">
        {year}
      </span>
      <span className="absolute top-[calc(55px*var(--hero-scale))] left-0 font-script text-hero-script whitespace-nowrap text-text-secondary text-shadow-glow">
        {name}
      </span>
      <span className="absolute top-[calc(255px*var(--hero-scale))] left-[calc(430px*var(--hero-scale))] font-display text-hero-title whitespace-nowrap text-text-accent text-shadow-glow">
        {title}
      </span>
    </h1>
  );
}
