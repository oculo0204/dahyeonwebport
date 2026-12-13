import { useMemo } from 'react';
import sampleProjects from '@/assets/data/projects.sample.json';
import type { Project } from '@/types/project.types';

// TODO(5단계): 빌드 스크립트가 만드는 projects.json으로 바꾼다
const allProjects = sampleProjects as Project[];

/** 정렬: order가 있는 글을 숫자순으로 먼저, 나머지는 createdAt 최신순 */
function sortProjects(projects: Project[]): Project[] {
  return [...projects].sort((a, b) => {
    if (a.order !== null && b.order !== null) return a.order - b.order;
    if (a.order !== null) return -1;
    if (b.order !== null) return 1;
    return b.createdAt.localeCompare(a.createdAt);
  });
}

const sorted = sortProjects(allProjects);

/** 프로젝트 목록. category가 'ALL'이 아니면 그 카테고리에 속한 것만 */
export function useProjects(category: string = 'ALL'): Project[] {
  return useMemo(
    () => (category === 'ALL' ? sorted : sorted.filter((p) => p.categories.includes(category))),
    [category],
  );
}

export function useProject(slug: string | undefined): Project | undefined {
  return useMemo(() => sorted.find((p) => p.slug === slug), [slug]);
}
