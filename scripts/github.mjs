/* global fetch, URL */
// GitHub Discussions를 읽고 쓰는 공통 코드. fetch-projects.mjs와 example-posts.mjs가 쓴다.
import { readFileSync } from 'node:fs';
import process from 'node:process';

const CATEGORY_SLUG = 'projects';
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
export const { owner, repo, siteOwner } = resolveGithub();

/** "예시 글" 워크플로가 쓴 글인지. 이 봇 계정으로는 이 저장소의 워크플로만 글을 쓸 수 있다 */
export const isExampleBot = (author) => author?.__typename === 'Bot' && author.login === 'github-actions';

export async function graphql(token, query, variables) {
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  if (!response.ok) throw new Error(`GitHub API 응답 ${response.status}`);
  const { data, errors } = await response.json();
  if (errors?.length) throw new Error(errors.map((error) => error.message).join(' / '));
  return data;
}

/** Projects 카테고리의 글 전부. 거르는 일은 부르는 쪽에서 한다 */
export async function fetchDiscussions(token) {
  // discussionCategory(slug:)는 있는 카테고리도 못 찾는 경우가 있어, 목록에서 주소나 이름으로 찾는다
  const { repository } = await graphql(
    token,
    `
      query ($owner: String!, $repo: String!) {
        repository(owner: $owner, name: $repo) {
          id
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
  if (!repository) throw new Error(`저장소 ${owner}/${repo}를 찾을 수 없습니다.`);
  const categories = repository.discussionCategories.nodes;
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
    const data = await graphql(
      token,
      `
        query ($owner: String!, $repo: String!, $categoryId: ID!, $after: String) {
          repository(owner: $owner, name: $repo) {
            discussions(first: 50, after: $after, categoryId: $categoryId) {
              nodes {
                id
                number
                title
                body
                closed
                createdAt
                updatedAt
                author {
                  __typename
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
    const { discussions } = data.repository;
    nodes.push(...discussions.nodes);
    after = discussions.pageInfo.hasNextPage ? discussions.pageInfo.endCursor : null;
  } while (after);
  return { repositoryId: repository.id, categoryId: category.id, discussions: nodes };
}
