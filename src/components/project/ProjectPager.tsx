import { useMemo } from 'react';
import { A11y, Keyboard, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { ProjectCard } from '@/components/common';
import { useProjectsPerPage } from '@/hooks/useMediaQuery';
import type { LocaleCode } from '@/types/locale.types';
import type { Project } from '@/types/project.types';

interface ProjectPagerProps {
  projects: Project[];
  locale: LocaleCode;
  /** 필터가 바뀌면 첫 페이지로 돌아가게 하는 키 */
  resetKey: string;
}

const GRID =
  'grid w-full grid-cols-3 gap-x-ds-lg gap-y-[60px] max-xl:grid-cols-2 max-xl:gap-x-ds-md max-xl:gap-y-ds-lg max-md:grid-cols-1';

function Grid({ projects, locale }: { projects: Project[]; locale: LocaleCode }) {
  return (
    <ul className={GRID}>
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} locale={locale} />
        </li>
      ))}
    </ul>
  );
}

/**
 * 프로젝트 카드 목록. 한 페이지 개수(PC 6 · 태블릿 4 · 모바일 3)를 넘으면
 * 페이지로 나누고 아래 점(Swiper 페이지네이션)으로 넘긴다. 드래그·스와이프·키보드 ←→도 된다.
 */
export default function ProjectPager({ projects, locale, resetKey }: ProjectPagerProps) {
  const perPage = useProjectsPerPage();
  const pages = useMemo(() => {
    const result: Project[][] = [];
    for (let i = 0; i < projects.length; i += perPage) result.push(projects.slice(i, i + perPage));
    return result;
  }, [projects, perPage]);

  if (pages.length <= 1) {
    return (
      <div className="w-full max-w-content">
        <Grid projects={projects} locale={locale} />
      </div>
    );
  }

  return (
    <div className="project-pager flex w-full max-w-content flex-col items-center gap-ds-lg">
      <Swiper
        key={`${resetKey}-${perPage}`}
        className="w-full"
        modules={[Pagination, Keyboard, A11y]}
        slidesPerView={1}
        spaceBetween={40}
        keyboard={{ enabled: true, onlyInViewport: true }}
        pagination={{ el: '.project-pager-dots', clickable: true }}>
        {/* 높이는 가장 긴 페이지에 맞춰 고정 — 카드가 적은 마지막 페이지로 넘겨도 화면이 밀리지 않게 */}
        {pages.map((page, i) => (
          <SwiperSlide key={i}>
            <Grid projects={page} locale={locale} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="project-pager-dots flex justify-center" />
    </div>
  );
}
