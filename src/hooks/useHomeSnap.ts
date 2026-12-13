import { useEffect, useRef } from 'react';

const DURATION = 900; // ms — "쓱" 내려가는 시간
const MIN_DELTA = 4; // 트랙패드의 아주 작은 흔들림은 무시

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/**
 * 첫 화면(Home)에서만 동작하는 스냅 스크롤.
 * - Home에서 아래로 조금만 스크롤해도 다음 섹션(About) 맨 위까지 부드럽게 내려간다
 * - 다음 섹션 맨 위에서 위로 스크롤하면 Home으로 부드럽게 올라간다
 * - 그 아래(About 안쪽, Project…)는 평소처럼 자유롭게 스크롤된다
 * 휠·키보드(↓ ↑ PageDown PageUp Space)·터치를 지원하고, '동작 줄이기' 설정이면 끈다.
 */
export function useHomeSnap(homeId: string, nextId: string) {
  const animating = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const nextTop = () => document.getElementById(nextId)?.offsetTop ?? 0;
    const inHomeZone = () => window.scrollY < nextTop() - 1; // Home이 화면에 걸쳐 있음
    const atNextTop = () => Math.abs(window.scrollY - nextTop()) <= 1;

    const animateTo = (target: number) => {
      const start = window.scrollY;
      const distance = target - start;
      if (Math.abs(distance) < 1) return;
      animating.current = true;
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / DURATION);
        window.scrollTo(0, start + distance * easeInOutCubic(p));
        if (p < 1) requestAnimationFrame(step);
        else animating.current = false;
      };
      requestAnimationFrame(step);
    };

    /** 방향에 따라 스냅할지 정한다. 스냅했으면 true */
    const snap = (direction: 1 | -1) => {
      if (!document.getElementById(homeId)) return false;
      if (direction > 0 && inHomeZone()) {
        animateTo(nextTop());
        return true;
      }
      if (direction < 0 && (inHomeZone() || atNextTop()) && window.scrollY > 0) {
        animateTo(0);
        return true;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // 확대/축소 제스처
      if (animating.current) {
        if (window.scrollY <= nextTop() + 1) e.preventDefault(); // 내려가는 중엔 휠 입력을 먹는다
        return;
      }
      if (Math.abs(e.deltaY) < MIN_DELTA) return;
      if (snap(e.deltaY > 0 ? 1 : -1)) e.preventDefault();
    };

    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))) return;
      const down = ['ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey);
      const up = ['ArrowUp', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey);
      if (!down && !up) return;
      if (animating.current) {
        e.preventDefault();
        return;
      }
      if (snap(down ? 1 : -1)) e.preventDefault();
    };

    let touchY: number | null = null;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null) return;
      if (animating.current) {
        e.preventDefault();
        return;
      }
      const dy = touchY - (e.touches[0]?.clientY ?? touchY);
      if (Math.abs(dy) < 30) return;
      if (snap(dy > 0 ? 1 : -1)) {
        e.preventDefault();
        touchY = null;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [homeId, nextId]);
}
