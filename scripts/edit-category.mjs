/* global console */
// "카테고리 설정" 글의 목록(- 이름)을 글쓰기 양식의 카테고리 선택지에 옮긴다. .github/workflows/category.yml이 실행한다.
// 환경변수: DISCUSSION_BODY(글 본문). `- `로 시작하지 않는 줄은 설명으로 보고 무시한다.
import { writeFileSync } from 'node:fs';
import process from 'node:process';
import { formPath, parseForm } from './categories.mjs';

function readList(body) {
  const names = [];
  for (const line of body.split(/\r\n|\r|\n/)) {
    const name = /^\s*[-*]\s+(.+?)\s*$/.exec(line)?.[1];
    if (!name || names.some((other) => other.toLowerCase() === name.toLowerCase())) continue;
    // ALL 버튼은 사이트가 항상 넣는다
    if (name.toLowerCase() === 'all') continue;
    if (name.length > 40 || name.toLowerCase() === 'none' || /[,"'\\#\p{Cc}]/u.test(name)) {
      throw new Error(`'${name}'은(는) 쓸 수 없습니다. 이름은 40자까지이고 쉼표, 따옴표, #, \\는 쓸 수 없습니다.`);
    }
    names.push(name);
  }
  if (names.length === 0) throw new Error("카테고리가 없습니다. 한 줄에 하나씩 '- 이름'으로 적어 주세요.");
  return names;
}

try {
  const names = readList(process.env.DISCUSSION_BODY ?? '');
  const { lines, items } = parseForm();
  if (names.join('\n') !== items.map(({ name }) => name).join('\n')) {
    const first = items[0].line;
    const indent = /^\s*/.exec(lines[first])[0];
    const kept = lines.filter((_, i) => !items.some(({ line }) => line === i));
    kept.splice(first, 0, ...names.map((name) => `${indent}- '${name}'`));
    writeFileSync(formPath, kept.join('\n'));
  }
  console.log(`::notice::카테고리: ${names.join(', ')}`);
} catch (error) {
  console.log(`::error::${error.message}`);
  process.exitCode = 1;
}
