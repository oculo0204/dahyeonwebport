/* global console, fetch, URL */
// 빌드 전에 GitHub Discussions(Projects 카테고리)의 글을 읽어 src/assets/data/projects.json을 만든다.
// - 설정은 site.config.json에서 읽는다. 환경변수는 GITHUB_TOKEN과 Actions가 넣어 주는 GITHUB_REPOSITORY만 쓴다.
// - 카테고리(필터 버튼)는 글쓰기 양식의 선택지가 기준이다. 읽어서 src/assets/data/categories.json으로 만든다.
// - 토큰이 없으면(로컬 개발) projects.sample.json을 복사한다.
// - 글 하나가 잘못돼도 경고만 하고 계속한다. API 호출이 실패하면 빌드를 멈춰 기존 사이트를 지킨다.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import process from 'node:process';
import { readCategories } from './categories.mjs';

const CATEGORY_SLUG = 'projects';
const samplePath = new URL('../src/assets/data/projects.sample.json', import.meta.url);
const outputPath = new URL('../src/assets/data/projects.json', import.meta.url);
const categoriesPath = new URL('../src/assets/data/categories.json', import.meta.url);
const config = JSON.parse(readFileSync(new URL('../site.config.json', import.meta.url), 'utf8'));

/**
 * Actions에서는 지금 저장소(GITHUB_REPOSITORY)를 기준으로 한다. 복사해 간 저장소에서 설정 파일을 고치지 않아도 된다.
 * 저장소 주인이 site.config.json의 owner와 다르면(복사본) 그 주인이 쓴 글만 가져온다.
 */
function resolveGithub() {
  const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
  if (!owner || !repo) return config.github;
  const isCopy = owner.toLowerCase() !== config.github.owner.toLowerCase();
  return { owner, repo, siteOwner: isCopy ? owner : config.github.siteOwner };
}
const { owner, repo, siteOwner } = resolveGithub();

/** 글쓰기 양식(.github/DISCUSSION_TEMPLATE/projects.yml)의 라벨. 순서도 양식과 같아야 한다 */
const LABELS = [
  ['slug', '주소 이름 (slug)'],
  ['categories', '카테고리'],
  ['summary', '한 줄 설명'],
  ['tags', '태그'],
  ['thumbnail', '썸네일'],
  ['order', '정렬 순서'],
  ['body', '본문'],
  ['titleEn', '제목 (EN)'],
  ['summaryEn', '한 줄 설명 (EN)'],
  ['bodyEn', '본문 (EN)'],
];

const warn = (message) => console.log(`::warning::${message}`);

/**
 * `### 라벨` 줄을 기준으로 칸을 나눈다. 라벨은 양식 순서대로만 인정하므로
 * 본문에 `### 태그` 같은 소제목을 써도 본문으로 남는다.
 */
function parseSections(markdown) {
  const sections = {};
  let current = -1;
  for (const line of markdown.replace(/\r\n?/g, '\n').split('\n')) {
    const heading = /^###\s+(.+?)\s*$/.exec(line)?.[1];
    const index = heading ? LABELS.findIndex(([, label], i) => i > current && label === heading) : -1;
    if (index >= 0) {
      current = index;
      sections[LABELS[index][0]] = [];
    } else if (current >= 0) {
      sections[LABELS[current][0]].push(line);
    }
  }
  return Object.fromEntries(
    Object.entries(sections).map(([key, lines]) => {
      const value = lines.join('\n').trim();
      return [key, value === '_No response_' ? '' : value];
    }),
  );
}

function attribute(tag, name) {
  const match = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i').exec(tag);
  return (match?.[1] ?? match?.[2] ?? '').replace(/&amp;/g, '&');
}

/** GitHub에 이미지를 끌어다 놓으면 생기는 <img> 태그를 마크다운 이미지로 바꾼다(상세 페이지는 HTML을 그리지 않는다) */
function convertImages(markdown) {
  return markdown.replace(/<img\b[^>]*>/gi, (tag) => {
    const src = attribute(tag, 'src');
    return src ? `![${attribute(tag, 'alt').replace(/[[\]]/g, '')}](${src})` : '';
  });
}

function firstImageUrl(markdown) {
  return /!\[[^\]]*\]\(\s*<?(https:\/\/[^\s)>]+)/.exec(convertImages(markdown))?.[1] ?? null;
}

const splitList = (value) => [
  ...new Set(
    value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean),
  ),
];

function toProject(discussion, usedSlugs, allCategories) {
  const where = `#${discussion.number} "${discussion.title}"`;
  const sections = parseSections(discussion.body);
  for (const [key, label] of LABELS) {
    if (!(key in sections)) warn(`${where}: '### ${label}' 제목 줄이 없어 빈 값으로 처리합니다.`);
  }
  const get = (key) => sections[key] ?? '';

  let slug = get('slug');
  if (!/^[a-z0-9-]+$/.test(slug) || usedSlugs.has(slug)) {
    const fallback = `project-${discussion.number}`;
    warn(`${where}: 주소 이름 '${slug}'이 비었거나 형식이 틀렸거나 겹쳐서 '${fallback}'을 씁니다.`);
    slug = fallback;
  }
  usedSlugs.add(slug);

  const categories = splitList(get('categories')).filter((category) => {
    if (allCategories.includes(category)) return true;
    warn(`${where}: 카테고리 '${category}'는 글쓰기 양식에 없어 뺍니다.`);
    return false;
  });
  const tags = splitList(get('tags'));

  const thumbnailUrl = firstImageUrl(get('thumbnail'));
  if (!thumbnailUrl) warn(`${where}: 썸네일 이미지를 찾지 못했습니다.`);

  const orderText = get('order');
  const order = orderText && Number.isFinite(Number(orderText)) ? Number(orderText) : null;
  if (orderText && order === null) warn(`${where}: 정렬 순서 '${orderText}'가 숫자가 아니어서 무시합니다.`);

  return {
    slug,
    title: { ko: discussion.title, en: get('titleEn') || null },
    summary: { ko: get('summary'), en: get('summaryEn') || null },
    body: { ko: convertImages(get('body')), en: convertImages(get('bodyEn')) || null },
    categories,
    tags: tags.length > 0 ? tags : categories,
    thumbnailUrl,
    order,
    createdAt: discussion.createdAt,
    updatedAt: discussion.updatedAt,
    discussionNumber: discussion.number,
  };
}

/** order가 있는 글을 숫자순으로 먼저, 나머지는 createdAt 최신순 */
function compareProjects(a, b) {
  if (a.order !== null && b.order !== null) return a.order - b.order;
  if (a.order !== null) return -1;
  if (b.order !== null) return 1;
  return b.createdAt.localeCompare(a.createdAt);
}

async function graphql(token, query, variables) {
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  if (!response.ok) throw new Error(`GitHub API 응답 ${response.status}`);
  const { data, errors } = await response.json();
  if (errors?.length) throw new Error(errors.map((error) => error.message).join(' / '));
  if (!data?.repository) throw new Error(`저장소 ${owner}/${repo}를 찾을 수 없습니다.`);
  return data.repository;
}

async function fetchDiscussions(token) {
  // discussionCategory(slug:)는 있는 카테고리도 못 찾는 경우가 있어, 목록에서 주소나 이름으로 찾는다
  const { discussionCategories } = await graphql(
    token,
    `
      query ($owner: String!, $repo: String!) {
        repository(owner: $owner, name: $repo) {
          discussionCategories(first: 100) {
            nodes {
              id
              name
              slug
            }
          }
        }
      }
    `,
    { owner, repo },
  );
  const categories = discussionCategories.nodes;
  const category =
    categories.find(({ slug }) => slug === CATEGORY_SLUG) ??
    categories.find(({ name }) => name.trim().toLowerCase() === CATEGORY_SLUG);
  if (!category) {
    const found = categories.map(({ name, slug }) => `${name}(${slug})`).join(', ') || '없음';
    throw new Error(`Discussions에 'Projects' 카테고리가 없습니다. 지금 있는 카테고리: ${found}`);
  }

  const nodes = [];
  let after = null;
  do {
    const { discussions } = await graphql(
      token,
      `
        query ($owner: String!, $repo: String!, $categoryId: ID!, $after: String) {
          repository(owner: $owner, name: $repo) {
            discussions(first: 50, after: $after, categoryId: $categoryId) {
              nodes {
                number
                title
                body
                closed
                createdAt
                updatedAt
                author {
                  login
                }
              }
              pageInfo {
                hasNextPage
                endCursor
              }
            }
          }
        }
      `,
      { owner, repo, categoryId: category.id, after },
    );
    nodes.push(...discussions.nodes);
    after = discussions.pageInfo.hasNextPage ? discussions.pageInfo.endCursor : null;
  } while (after);
  return nodes;
}

async function main() {
  const categories = readCategories();
  writeFileSync(categoriesPath, `${JSON.stringify(categories, null, 2)}\n`);

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    copyFileSync(samplePath, outputPath);
    console.log('GITHUB_TOKEN이 없어 샘플 프로젝트(projects.sample.json)를 씁니다.');
    return;
  }

  let projects = [];
  if (!siteOwner) {
    warn('site.config.json의 github.siteOwner가 비어 있어 글을 가져오지 않습니다.');
  } else {
    // 사이트 주인이 쓴, 닫히지 않은 글만. 오래된 글이 먼저 주소 이름을 차지한다
    const usedSlugs = new Set();
    projects = (await fetchDiscussions(token))
      .filter((d) => !d.closed && d.author?.login.toLowerCase() === siteOwner.toLowerCase())
      .sort((a, b) => a.number - b.number)
      .map((d) => toProject(d, usedSlugs, categories))
      .sort(compareProjects);
  }
  writeFileSync(outputPath, `${JSON.stringify(projects, null, 2)}\n`);
  console.log(`프로젝트 ${projects.length}개를 가져왔습니다.`);
}

main().catch((error) => {
  console.log(`::error::프로젝트 데이터를 만들지 못했습니다: ${error.message}`);
  process.exitCode = 1;
});
