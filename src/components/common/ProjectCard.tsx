import { Link } from 'react-router-dom';
import { pickLocalized } from '@/locales';
import type { LocaleCode } from '@/types/locale.types';
import type { Project } from '@/types/project.types';
import Tag from './Tag';

interface ProjectCardProps {
  project: Project;
  locale: LocaleCode;
}

/** Project Card — 그리드 칸을 꽉 채운다(1920에서 500). 썸네일 비율 500:281. 카드 전체가 상세 링크 */
export default function ProjectCard({ project, locale }: ProjectCardProps) {
  const title = pickLocalized(project.title, locale);
  const summary = pickLocalized(project.summary, locale);

  return (
    <Link to={`/projects/${project.slug}`} className="group flex w-full flex-col gap-ds-md">
      <div className="aspect-[500/281] w-full overflow-hidden rounded-md bg-bg-thumbnail">
        {project.thumbnailUrl && (
          <img
            src={project.thumbnailUrl}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-col gap-ds-sm">
        <div className="flex flex-col gap-ds-2xs">
          <h3 className="text-h2 font-semibold text-text-primary">{title}</h3>
          <p className="text-body-lg font-light text-text-primary">{summary}</p>
        </div>
        {project.tags.length > 0 && (
          <ul className="flex flex-wrap gap-ds-xs">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Tag label={tag} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}
