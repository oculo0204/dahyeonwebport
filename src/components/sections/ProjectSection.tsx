import { AmbientGlow, Chip, ProjectCard } from '@/components/common';
import { siteConfig } from '@/config/site.config';
import { useProjects } from '@/hooks/useProjects';
import { useFilterStore } from '@/stores/filterStore';
import type { Locale, LocaleCode } from '@/types/locale.types';
import DecorationTitle from './DecorationTitle';

interface ProjectSectionProps {
  t: Locale;
  locale: LocaleCode;
}

/** Project — 헤더 높이 102 + 시안 padding-top 115 = 217. 앰비언트 글로우·장식 타이틀 위에 카테고리 필터와 3열 카드 그리드 */
export default function ProjectSection({ t, locale }: ProjectSectionProps) {
  const { category, setCategory } = useFilterStore();
  const projects = useProjects(category);
  const filters = [
    { value: 'ALL', label: t.project.all },
    ...siteConfig.categories.map((c) => ({ value: c, label: c })),
  ];

  return (
    <section id="project" className="relative">
      {/* 글로우는 아래(Contact 쪽)로 자연스럽게 번지게 두고, 장식 타이틀은 오른쪽 끝에서 흐려지며 잘린다 */}
      <AmbientGlow className="top-[579px] left-[342px]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_right,black_calc(100%_-_400px),transparent)]">
        <DecorationTitle text={t.project.decoration} className="top-[-40px] left-[1148px] opacity-8" />
      </div>

      <div className="relative flex flex-col items-center gap-ds-xl pt-[217px] pb-[200px]">
        <ul className="flex gap-ds-sm">
          {filters.map((f) => (
            <li key={f.value}>
              <Chip label={f.label} active={category === f.value} onClick={() => setCategory(f.value)} />
            </li>
          ))}
        </ul>

        {projects.length > 0 ? (
          <ul className="grid w-content grid-cols-3 gap-x-ds-lg gap-y-[60px]">
            {projects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} locale={locale} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-body-lg font-light text-text-muted">{t.project.empty}</p>
        )}
      </div>
    </section>
  );
}
