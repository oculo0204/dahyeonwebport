/* global URL */
// 카테고리(필터 버튼) 목록. 글쓰기 양식(projects.yml)의 `id: categories` 칸에 있는 options가 단일 출처다.
import { readFileSync } from 'node:fs';

export const formPath = new URL('../.github/DISCUSSION_TEMPLATE/projects.yml', import.meta.url);
const file = '.github/DISCUSSION_TEMPLATE/projects.yml';

/** 양식의 줄 목록과, 그 안의 카테고리 { name, line(줄 번호) } 목록을 돌려준다 */
export function parseForm() {
  const lines = readFileSync(formPath, 'utf8').split(/\r?\n/);
  const field = lines.findIndex((line) => /^\s*id:\s*categories\s*$/.test(line));
  const start = field < 0 ? -1 : lines.findIndex((line, i) => i > field && /^\s*options:\s*$/.test(line));
  const items = [];
  for (let i = start + 1; start >= 0 && i < lines.length; i += 1) {
    if (/^\s*(#.*)?$/.test(lines[i])) continue;
    const value = /^\s*-\s+(.+?)(?:\s+#.*)?\s*$/.exec(lines[i])?.[1];
    if (!value) break;
    items.push({ name: value.replace(/^(["'])(.*)\1$/, '$2').trim(), line: i });
  }
  if (items.length === 0) throw new Error(`${file}에서 카테고리 목록(options)을 찾지 못했습니다.`);
  return { lines, items };
}

export function readCategories() {
  const names = parseForm().items.map(({ name }) => name);
  const comma = names.find((name) => name.includes(','));
  if (comma) throw new Error(`${file}: 카테고리 이름 '${comma}'에는 쉼표를 쓸 수 없습니다.`);
  if (new Set(names).size !== names.length) throw new Error(`${file}: 같은 카테고리가 두 번 있습니다.`);
  return names;
}
