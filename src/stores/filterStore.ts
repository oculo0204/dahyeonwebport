import { create } from 'zustand';

interface FilterState {
  /** 'ALL' 또는 siteConfig.categories 중 하나 */
  category: string;
  setCategory: (category: string) => void;
}

/** 프로젝트 카테고리 필터. 상세 페이지에 다녀와도 선택이 유지되도록 전역에 둔다 */
export const useFilterStore = create<FilterState>((set) => ({
  category: 'ALL',
  setCategory: (category) => set({ category }),
}));
