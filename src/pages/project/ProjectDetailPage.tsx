import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { AmbientGlow, Tag } from '@/components/common';
import MarkdownBody from '@/components/project/MarkdownBody';
import SiteHeader from '@/components/sections/SiteHeader';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useProject } from '@/hooks/useProjects';
import { useT } from '@/hooks/useT';
import { pickLocalized } from '@/locales';
import { useLocaleStore } from '@/stores/localeStore';

/** 프로젝트 상세 — 디자인 없음. 제목 · 카테고리 · 한 줄 설명 · 썸네일 · 마크다운 본문의 기본 레이아웃 */
export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = useProject(slug);
  const t = useT();
  const locale = useLocaleStore((s) => s.locale);
  const navigate = useNavigate();
  const location = useLocation();

  const title = project ? pickLocalized(project.title, locale) : t.detail.notFound;
  useDocumentTitle(`${title} — ${t.meta.title}`);

  /** 메인의 섹션으로 이동. 메인 페이지가 state.scrollTo를 보고 스크롤한다 */
  // preventScrollReset: 스크롤 복원이 맨 위로 되돌리지 않게 해서, 메인이 직접 섹션으로 스크롤하게 한다
  const goToSection = (id: string) => navigate('/', { state: { scrollTo: id }, preventScrollReset: true });

  /** 메인에서 들어왔으면 뒤로가기(스크롤 위치 복원), 주소로 바로 들어왔으면 Project 섹션으로 */
  const goBack = () => {
    if (location.key !== 'default') navigate(-1);
    else goToSection('project');
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <SiteHeader activeSection="project" onNavigate={goToSection} onLogoClick={() => goToSection('home')} />
      <AmbientGlow className="top-[400px] left-[342px] max-xl:left-1/2 max-xl:size-[800px] max-xl:-translate-x-1/2 max-xl:blur-[160px] max-md:size-[480px] max-md:blur-[100px]" />

      <main className="relative mx-auto flex w-[1000px] flex-col gap-ds-lg pt-[217px] pb-ds-2xl max-xl:w-full max-xl:px-ds-lg max-xl:pt-[160px] max-md:gap-ds-md max-md:px-ds-md max-md:pt-[110px]">
        <button
          type="button"
          onClick={goBack}
          className="w-fit cursor-pointer text-body-md font-light text-text-muted transition-colors duration-300 hover:text-text-accent">
          ← {t.detail.back}
        </button>

        {project ? (
          <article className="flex flex-col gap-ds-lg">
            <header className="flex flex-col gap-ds-md">
              {project.categories.length > 0 && (
                <ul className="flex flex-wrap gap-ds-xs">
                  {project.categories.map((c) => (
                    <li key={c}>
                      <Tag label={c} />
                    </li>
                  ))}
                </ul>
              )}
              <h1 className="text-h1 font-bold text-text-primary">{title}</h1>
              <p className="text-body-lg font-light text-text-secondary">{pickLocalized(project.summary, locale)}</p>
            </header>

            <div className="aspect-[500/281] w-full overflow-hidden rounded-md bg-bg-thumbnail">
              {project.thumbnailUrl && <img src={project.thumbnailUrl} alt="" className="size-full object-cover" />}
            </div>

            <MarkdownBody markdown={pickLocalized(project.body, locale)} />
          </article>
        ) : (
          <p className="text-body-lg font-light text-text-secondary">{t.detail.notFound}</p>
        )}
      </main>
    </div>
  );
}
