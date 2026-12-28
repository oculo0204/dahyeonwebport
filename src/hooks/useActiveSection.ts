import { useEffect, useState } from 'react';

/**
 * 화면 세로 가운데 선에 걸친 섹션의 id를 돌려준다(IntersectionObserver).
 * 메뉴에 없는 섹션(home)이 걸리면 그 id 그대로 돌려주므로, 메뉴 쪽에서는 active가 없다.
 * 페이지 맨 끝에 닿으면 마지막 섹션을 돌려준다.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(',');

  useEffect(() => {
    const elements = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));

    // 페이지 맨 끝까지 내려가면 마지막 섹션을 active로(마지막 섹션이 가운데 선에 못 닿는 경우 대비)
    const last = elements[elements.length - 1];
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) setActive(last.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [key]);

  return active;
}

/** 섹션으로 부드럽게 스크롤. 움직임 줄이기 설정이면 바로 이동 */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}
