export interface LocalizedText {
  ko: string;
  en: string | null; // 비어 있으면 화면에서 ko로 대체
}

export interface Project {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText; // 마크다운
  categories: string[];
  tags: string[];
  thumbnailUrl: string | null;
  order: number | null;
  createdAt: string;
  updatedAt: string;
  discussionNumber: number;
}
