/* global console, URL */
// 배포 빌드 전에 GitHub Secret(SITE_PRIVATE_JSON)으로 src/config/private.json을 만든다.
// 값은 로그에 찍지 않는다. Secret이 없으면 자리표시 값(private.example.json)으로 빌드된다.
import { readFileSync, writeFileSync } from 'node:fs';
import process from 'node:process';

const examplePath = new URL('../src/config/private.example.json', import.meta.url);
const targetPath = new URL('../src/config/private.json', import.meta.url);
const raw = process.env.SITE_PRIVATE_JSON;

if (!raw || !raw.trim()) {
  console.log('::warning::SITE_PRIVATE_JSON secret이 없어 개인정보를 자리표시 값(▨▨▨)으로 빌드합니다.');
  process.exit(0);
}

let data;
try {
  data = JSON.parse(raw);
} catch {
  console.log(
    '::error::SITE_PRIVATE_JSON이 올바른 JSON이 아닙니다. private.json 내용을 그대로 붙여 넣었는지 확인하세요.',
  );
  process.exit(1);
}

const example = JSON.parse(readFileSync(examplePath, 'utf8'));
const missing = Object.keys(example).filter((key) => !(key in data));
if (missing.length > 0) {
  console.log(`::error::SITE_PRIVATE_JSON에 빠진 항목이 있습니다: ${missing.join(', ')}`);
  process.exit(1);
}

writeFileSync(targetPath, JSON.stringify(data, null, 2));
console.log('private.json을 만들었습니다.');
