/* global console, setTimeout */
// 예시 프로젝트 글을 Discussions에 넣거나 지운다. .github/workflows/examples.yml이 실행한다.
// 환경변수: EXAMPLE_ACTION(넣기 | 지우기), GITHUB_TOKEN, GITHUB_REPOSITORY
import process from 'node:process';
import { readCategories } from './categories.mjs';
import { fetchDiscussions, graphql, isExampleBot, owner, repo } from './github.mjs';

// PC에서 한 쪽에 6개까지 보이므로, 넘어가는 모습까지 볼 수 있게 8개를 둔다
const EXAMPLES = [
  {
    title: '[예시] 산책 기록 앱',
    slug: 'example-app',
    category: 'UX·UI',
    summary: '산책길을 지도에 남기는 모바일 앱 디자인',
    tags: '앱, UX 리서치',
    image: 'example-app.png',
    intro: '매일 걷는 길을 지도와 사진으로 남기는 모바일 앱입니다. 기록을 쉽게 시작하는 데 집중했습니다.',
    roles: ['사용자 인터뷰', '와이어프레임', 'UI 디자인'],
    titleEn: '[Example] Walk journal app',
    summaryEn: 'Mobile app design for recording walks on a map',
  },
  {
    title: '[예시] 동네 카페 브랜딩',
    slug: 'example-brand',
    category: 'BX',
    summary: '작은 카페의 로고와 명함, 패키지 디자인',
    tags: '로고, 패키지',
    image: 'example-brand.png',
    intro: '두 사람이 함께 운영하는 카페라서, 겹쳐진 두 개의 원을 로고로 만들었습니다.',
    roles: ['로고 디자인', '명함과 패키지 디자인'],
    titleEn: '[Example] Neighborhood cafe branding',
    summaryEn: 'Logo, business card, and packaging for a small cafe',
  },
  {
    title: '[예시] 작은 전시 공간',
    slug: 'example-space',
    category: 'Space Design',
    summary: '한 작품에 집중하도록 만든 전시 공간',
    tags: '전시, 공간',
    image: 'example-space.png',
    intro: '들어서면 정면의 빛나는 문이 먼저 보이도록 벽과 바닥의 색을 어둡게 맞춘 전시 공간입니다.',
    roles: ['공간 기획', '동선 설계', '3D 시안'],
    titleEn: '[Example] Small exhibition space',
    summaryEn: 'An exhibition space designed around a single work',
  },
  {
    title: '[예시] 새싹 캐릭터',
    slug: 'example-character',
    category: 'Character Design',
    summary: '머리에 새싹이 난 캐릭터와 굿즈 디자인',
    tags: '캐릭터, 굿즈',
    image: 'example-character.png',
    intro: '화분에서 태어난 동그란 캐릭터입니다. 기분에 따라 머리의 새싹 모양이 달라집니다.',
    roles: ['캐릭터 디자인', '표정과 동작 시트', '굿즈 디자인'],
    titleEn: '[Example] Sprout character',
    summaryEn: 'A sprout-headed character and its goods',
  },
  {
    title: '[예시] 책 읽는 웹사이트',
    slug: 'example-web',
    category: 'UX·UI',
    summary: '긴 글을 편하게 읽도록 만든 웹 디자인',
    tags: '웹, 타이포그래피',
    image: 'example-web.png',
    intro: '긴 글을 끝까지 읽게 만드는 것을 목표로, 글자 크기와 줄 간격부터 정한 읽기 전용 웹사이트입니다.',
    roles: ['화면 구조 설계', '타이포그래피', '웹 디자인'],
    titleEn: '[Example] Reading website',
    summaryEn: 'A web design made for reading long texts',
  },
  {
    title: '[예시] 불꽃 축제 아이덴티티',
    slug: 'example-festival',
    category: 'BX',
    summary: '여름밤 불꽃 축제의 포스터와 그래픽',
    tags: '포스터, 그래픽',
    image: 'example-festival.png',
    intro: '크기가 다른 불꽃 세 개를 기본 그래픽으로 정하고, 포스터와 티켓에 반복해서 썼습니다.',
    roles: ['그래픽 모티프 디자인', '포스터 디자인'],
    titleEn: '[Example] Fireworks festival identity',
    summaryEn: 'Poster and graphics for a summer night festival',
  },
  {
    title: '[예시] 줄무늬 팝업스토어',
    slug: 'example-popup',
    category: 'Space Design',
    summary: '멀리서도 눈에 띄는 줄무늬 팝업스토어',
    tags: '팝업스토어, 공간',
    image: 'example-popup.png',
    intro: '멀리서도 알아볼 수 있도록 큰 줄무늬 차양을 중심에 둔 작은 팝업스토어입니다.',
    roles: ['외관 디자인', '진열 계획', '3D 시안'],
    titleEn: '[Example] Striped pop-up store',
    summaryEn: 'A pop-up store that stands out from afar',
  },
  {
    title: '[예시] 구름 이모티콘',
    slug: 'example-sticker',
    category: 'Character Design',
    summary: '하루의 기분을 담은 구름 이모티콘',
    tags: '이모티콘, 일러스트',
    image: 'example-sticker.png',
    intro: '기쁨, 윙크, 졸림, 놀람을 간단한 선으로 표현한 구름 이모티콘입니다.',
    roles: ['캐릭터 디자인', '표정 디자인'],
    titleEn: '[Example] Cloud stickers',
    summaryEn: 'Cloud stickers that show the mood of the day',
  },
];

/** 글쓰기 양식으로 쓴 글과 같은 모양의 본문을 만든다 */
function toBody(example, categories) {
  // 이미지 설명에 대괄호가 있으면 마크다운이 깨진다
  const image = `![${example.title.replace(/[[\]]/g, '')}](https://raw.githubusercontent.com/${owner}/${repo}/main/docs/images/${example.image})`;
  const sections = [
    ['주소 이름 (slug)', example.slug],
    // 카테고리를 지웠거나 바꿨으면 첫 번째 카테고리를 쓴다
    ['카테고리', categories.includes(example.category) ? example.category : categories[0]],
    ['한 줄 설명', example.summary],
    ['태그', example.tags],
    ['썸네일', image],
    ['정렬 순서', '_No response_'],
    [
      '본문',
      [
        '> 예시 글입니다. 내용을 내 작업으로 바꾸거나 지우세요.',
        `## 소개\n\n${example.intro}`,
        `## 맡은 일\n\n${example.roles.map((role) => `- ${role}`).join('\n')}`,
        '## 작업 과정\n\n어떤 순서로 만들었는지 적고, 중간중간 이미지를 끌어다 놓습니다.',
        `## 결과\n\n완성된 모습과 느낀 점을 적습니다.\n\n${image}`,
      ].join('\n\n'),
    ],
    ['제목 (EN)', example.titleEn],
    ['한 줄 설명 (EN)', example.summaryEn],
    ['본문 (EN)', '_No response_'],
  ];
  return sections.map(([label, value]) => `### ${label}\n\n${value}`).join('\n\n');
}

const normalize = (text) => text.replace(/\r\n?/g, '\n').trim();
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function add(token, { repositoryId, categoryId, discussions }) {
  const categories = readCategories();
  let count = 0;
  for (const example of EXAMPLES) {
    if (discussions.some(({ title }) => title === example.title)) {
      console.log(`이미 있어 건너뜁니다: ${example.title}`);
      continue;
    }
    if (count > 0) await wait(1500); // 글을 너무 빨리 이어서 쓰면 GitHub이 막는다
    await graphql(
      token,
      `
        mutation ($input: CreateDiscussionInput!) {
          createDiscussion(input: $input) {
            discussion {
              number
            }
          }
        }
      `,
      { input: { repositoryId, categoryId, title: example.title, body: toBody(example, categories) } },
    );
    count += 1;
  }
  return `예시 글 ${count}개를 넣었습니다.`;
}

/** 봇이 쓴 그대로인 예시만 지운다. 제목이나 내용을 한 글자라도 고친 글은 남긴다 */
async function remove(token, { discussions }) {
  const intros = new Map(EXAMPLES.map((example) => [example.title, example]));
  const categories = readCategories();
  let count = 0;
  for (const { id, title, body, author } of discussions) {
    const example = intros.get(title);
    if (!example || !isExampleBot(author)) continue;
    // 넣은 뒤 카테고리 목록이 바뀌었을 수 있어, 어느 카테고리로 만든 본문이든 같으면 그대로인 것으로 본다
    const originals = [example.category, ...categories].map((name) => normalize(toBody(example, [name])));
    if (!originals.includes(normalize(body))) {
      console.log(`고친 글이라 남깁니다: ${title}`);
      continue;
    }
    await graphql(
      token,
      `
        mutation ($input: DeleteDiscussionInput!) {
          deleteDiscussion(input: $input) {
            clientMutationId
          }
        }
      `,
      { input: { id } },
    );
    count += 1;
  }
  return `예시 글 ${count}개를 지웠습니다.`;
}

async function main() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN이 없습니다. GitHub의 Actions 화면에서 실행하세요.');
  const actions = { 넣기: add, 지우기: remove };
  const action = actions[process.env.EXAMPLE_ACTION];
  if (!action) throw new Error(`알 수 없는 작업입니다: ${process.env.EXAMPLE_ACTION}`);
  console.log(`::notice::${await action(token, await fetchDiscussions(token))}`);
}

main().catch((error) => {
  console.log(`::error::${error.message}`);
  process.exitCode = 1;
});
