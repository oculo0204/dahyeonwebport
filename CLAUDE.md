# 포트폴리오 웹사이트

개인 디자인 포트폴리오 사이트. PC(1920) 기준으로 먼저 만들고, 반응형은 나중에 추가한다.
**서버·DB 없는 정적 사이트**이고, 프로젝트 글은 **GitHub Discussions**로 관리한다.

- 사람 이름, 연락처, 소개 문구, 이력 같은 **개인 정보와 화면 문구는 컴포넌트나 이 문서에 직접 쓰지 않는다.** 모두 아래 세 곳에서 읽는다(자세한 내용은 "사이트 설정과 한·영 문구").
  - `site.config.json`: GitHub 정보 (앱·빌드 스크립트·Vite 설정이 함께 읽음)
  - `src/config/site.config.ts`: 언어와 무관한 사이트 값 (연락처, 링크, 스킬 등)
  - `src/locales/`: 한·영 화면 문구
- 이 문서에서 "사이트 주인"은 포트폴리오의 주인이자 프로젝트 글을 쓰는 사람을 말한다.
- 저장소는 공개이므로 위 파일에 넣은 값은 모두 공개된다. 공개해도 되는 정보만 넣는다(전화번호 같은 정보는 넣지 않는 것을 권장).
- 다국어 구조는 참고용 `portfolio` 폴더의 방식(`KR`/`EN` + React Context + `.env`)을 따르지 않는다. **이 문서의 방식(`ko`/`en` + zustand + 설정 파일)을 따른다.**

> 이 저장소의 기존 초기 설정(Vite + React 19 + TS + Tailwind v4, 폴더 구조, Prettier/ESLint/Husky)은 최대한 그대로 쓴다.
> 설정 파일은 아래 "설정 변경 허용 범위"에 적힌 것만 바꾼다. 그 밖의 것을 바꿔야 하면 먼저 물어본다.

---

## 기술 스택 (기존 설정 유지)

- Vite + React 19 + TypeScript (strict)
- 스타일: **Tailwind CSS v4** (`@tailwindcss/vite`). 디자인 토큰은 `src/index.css`의 `@theme`에 정의한다.
- 라우팅: react-router v7 (`src/app/routes.tsx`, `createBrowserRouter`)
- 애니메이션: motion
- 전역 상태: zustand (`src/stores/`). 언어 선택, 카테고리 필터 상태에 사용
- 아이콘: react-feather
- swiper: 프로젝트 목록 페이지 넘김(`src/components/project/ProjectPager.tsx`)에 사용
- 코드 스타일: 기존 Prettier(홑따옴표, 세미콜론, 120자) · ESLint · Husky + lint-staged 그대로
- axios, react-query는 이 사이트에서 쓰지 않는다. 지우지는 않는다.
- 다국어는 라이브러리 없이 타입이 있는 언어 파일 + zustand로 처리한다.

## 설정 변경 허용 범위

### 1단계 (초기 설정 정리)

1. **경로 별칭**: `tsconfig`의 `@/*` 등 별칭을 `vite.config.ts`의 `resolve.alias`에도 똑같이 추가한다. 타입은 `@/types/...`로 import한다(`@types/*` 별칭은 쓰지 않는다).
2. **nodePolyfills**: 설치되지 않은 `rollup-plugin-node-polyfills`를 가리키는 `crypto` alias만 뺀다. 플러그인 자체는 둔다.
3. **index.html**: 카카오맵 SDK `<script>` 삭제, Black Han Sans·M PLUS 1 대신 아래 "폰트"의 폰트 로드. `lang`과 `<title>`은 기본 언어 파일 값과 맞추고, 언어를 바꾸면 런타임에 `document.documentElement.lang`과 `document.title`도 바꾼다.
4. **src/index.css**: `@import "tailwindcss";` 아래에 `@theme` 블록 추가(아래 "디자인 토큰").
5. 그대로 둘 것: `src/styles/*.css`, `src/App.css`(지금 import되지 않음), `.stylelintrc`. 지우지 않는다.

### 4단계 (프로젝트 상세)

- 패키지 설치: `react-markdown`, `rehype-sanitize` (상세 본문 렌더링용. 새로 추가하는 패키지는 이 두 개뿐이다)

### 5단계 (Discussions CMS·배포)

- `package.json` 스크립트 **추가만**: `fetch:projects`, `predev`, `prebuild`, `postbuild`. 기존 `dev`, `build`, `lint`, `preview`, `prepare` 내용은 바꾸지 않는다.
- `.gitignore`에 `src/assets/data/projects.json` 추가
- Vite `base`와 라우터 `basename` (GitHub Pages 경로용, 아래 참고)
- `.github/` 아래 템플릿과 워크플로 추가

## 폴더 구조 (기존 README 규칙 따름)

```
site.config.json                # GitHub 정보 (앱·스크립트·Vite 공용)
src/
├── app/routes.tsx              # "/" → MainPage, "/projects/:slug" → ProjectDetailPage
├── pages/
│   ├── main/MainPage.tsx       # 원페이지: Home · About · Project · Contact 섹션
│   └── project/ProjectDetailPage.tsx
├── components/                 # 공통 컴포넌트, 섹션 컴포넌트
├── config/site.config.ts       # 언어와 무관한 사이트 설정 (site.config.json도 여기서 다시 내보냄)
├── locales/                    # ko.ts, en.ts, index.ts
├── hooks/                      # useActiveSection, useProjects, useT 등
├── types/                      # project.types.ts, locale.types.ts
├── assets/data/                # projects.json(빌드 때 생성), projects.sample.json
└── stores/                     # localeStore, filterStore
scripts/fetch-projects.mjs      # 빌드 전 Discussions → JSON
.github/DISCUSSION_TEMPLATE/projects.yml
.github/workflows/deploy.yml
README.md                       # 사이트 주인용 설명서(글 올리기·정보 바꾸기)
docs/DEVELOPMENT.md             # 개발자용 문서(로컬 실행·구조·배포)
```

각 폴더의 `README.md`에 적힌 작성 규칙을 따른다.

---

## 개인정보 (저장소에 올리지 않음)

About에 보이는 내용 전부 — 이름(한·영)·히어로 이름 표기·생년월일·연락처(이메일·전화)·헤드라인·키워드·학력·수상·경력·자격증·툴 숙련도 — 는 **코드와 저장소에 쓰지 않는다.** 섹션 라벨(INFORMATION 등)과 메뉴 같은 UI 문구만 언어 파일에 둔다.

- 형식(자리표시 값): `src/config/private.example.json` — 커밋한다. 키를 늘리거나 바꾸면 이 파일부터 고친다.
- 로컬 실제 값: `src/config/private.json` — `.gitignore`. example을 복사해서 채운다.
- 배포: GitHub Secret `SITE_PRIVATE_JSON`(private.json 내용 전체). Actions가 빌드 전에 `scripts/write-private.mjs`로 private.json을 만든다. 값은 로그에 찍지 않는다. Secret이 없으면 자리표시 값으로 빌드된다.
- 코드에서는 `src/config/private.ts`의 `privateInfo`로만 읽는다(`import.meta.glob`이라 파일이 없어도 빌드된다). 언어 파일은 `privateInfo`를 끼워 넣어 문구를 만든다(예: `` `${name} 포트폴리오` ``).
- 사이트에 보여 주는 값이므로 배포된 JS에서는 누구나 볼 수 있다. Secret은 저장소에 남지 않게 할 뿐이다. 감춰야 하는 정보는 넣지 않는다.
- 시안 스크린샷(`docs/design/screens/`)에는 실제 이름·연락처가 찍혀 있어 `.gitignore`로 제외했다(로컬 참고용). Claude 작업 캡처(`Claude outputs/`)도 제외한다.
- 커밋 전에는 실제 이름·연락처·학교 이름이 커밋 대상 파일에 없는지 검색해서 확인한다.

## 사이트 설정과 한·영 문구

### `site.config.json` (저장소 루트, 단일 출처)

앱(`src/config/site.config.ts`), 빌드 스크립트(`scripts/fetch-projects.mjs`), `vite.config.ts`가 **모두 이 파일 하나를 읽는다.** 같은 값을 다른 곳(환경변수, TS 파일)에 다시 적지 않는다.

```json
{
  "github": { "owner": "", "repo": "", "siteOwner": "" }
}
```

- `owner`/`repo`: 이 저장소. `repo`는 GitHub Pages `base` 경로에도 쓴다.
- `siteOwner`: 프로젝트 글 작성자로 인정할 GitHub 아이디.
- 카테고리(필터 버튼)는 여기 두지 않는다. 글쓰기 양식(`projects.yml`)의 dropdown `options`가 단일 출처이고, `scripts/fetch-projects.mjs`가 읽어 `src/assets/data/categories.json`(gitignore)을 만든다. 앱은 `siteConfig.categories`로 읽는다. 사이트 주인이 Discussions의 `카테고리 설정` 글을 고치면 `.github/workflows/category.yml`이 양식에 옮긴다.

### `src/config/site.config.ts` (언어와 무관한 값)

```ts
import shared from '../../site.config.json';

export const siteConfig = {
  ...shared,
  defaultLocale: 'ko',
  locales: ['ko', 'en'],
  contact: privateInfo.contact, // 개인정보 파일에서
  aboutPhotoUrl: null as string | null, // About 배경 사진(없으면 회색 그라데이션)
  links: [] as { label: string; url: string }[], // SNS 등
  skills: [] as { name: string; value: number }[], // About 툴 숙련도 (툴 이름은 번역하지 않음)
  heroYear: '2026',
} as const;
```

- 빈 값은 실제 값으로 채워 넣을 자리다. 컴포넌트에서 이름·연락처·아이디를 하드코딩하지 않는다.

### `src/locales/` (화면에 보이는 모든 문구)

- `ko.ts`를 기준으로 `Locale` 타입을 만들고(`src/types/locale.types.ts`, `export type Locale = typeof ko`), `en.ts`는 `Locale` 타입을 만족해야 한다. 키가 빠지면 타입 에러가 나게 한다.
- **`ko.ts`에는 `as const`를 붙이지 않는다.** 붙이면 값이 문자열 리터럴 타입이 되어 `en.ts`의 영어 문구가 전부 타입 에러가 난다.
- 들어가는 것: 사이트 제목·메타 설명, 이름, 메뉴 라벨, 히어로 문구, 스크롤 안내, About 헤드라인(강조 단어 분리), 키워드 칩, 섹션 라벨(INFORMATION 등), 이력 항목(날짜·내용·보조 설명), 필터 ALL 라벨, 빈 목록 문구, 상세 페이지 문구(뒤로가기 등), Contact 문구.
- 예시 구조:
  ```ts
  export const ko = {
    meta: { title: '', description: '' },
    nav: { about: 'About', project: 'Project', contact: 'Contact' },
    hero: { name: '', title: 'Portfolio', scrollHint: '' },
    about: {
      headline: { before: '', highlight: '', after: '' },
      keywords: [] as string[],
      sections: [] as { label: string; items: { date?: string; content: string; detail?: string }[] }[],
    },
    project: { all: 'ALL', empty: '' },
    detail: { back: '' },
    contact: { title: '', description: '' },
  };
  ```
- 현재 Figma 시안의 한국어 문구를 `ko.ts`에 옮기고, `en.ts`는 영어 번역으로 채운다. 번역이 확실하지 않은 문구는 `// TODO: 번역 확인` 주석을 단다.
- `useT()` 훅으로 현재 언어 문구를 읽는다. 언어 선택은 `localeStore`(zustand)에 두고 localStorage에 기억한다(접근은 try/catch). 처음 방문 시 `navigator.language`가 `ko`로 시작하면 한국어, 아니면 영어.
- 언어 전환 UI는 아직 디자인이 없다. 디자인 전까지 Header 오른쪽에 최소한의 `KO / EN` 토글을 둔다.

### 프로젝트 글의 언어

- Discussions 글은 한국어가 기본이다. 영어 칸(아래 양식의 `제목 (EN)`, `한 줄 설명 (EN)`, `본문 (EN)`)은 선택이고, 비어 있으면 영어 화면에서도 한국어 내용을 보여 준다.

---

## 디자인 원본

- **기준 문서: `docs/design/DESIGN-SPEC.md`** (토큰 값, 컴포넌트 치수, 섹션 레이아웃 전부)
- 참고 스크린샷: `docs/design/screens/*.png` (축소본. 치수는 스펙 문서 값을 따른다. 개인정보가 찍혀 있어 로컬에만 있고 저장소에는 없다)
- 아이콘 SVG: `src/assets/icons/` (logo, star, chevron, underline-brush — `currentColor`). svgr로 `import X from '@/assets/icons/x.svg?react'`처럼 컴포넌트로 가져온다.

**Figma MCP는 기본적으로 쓰지 않는다.** 파일이 Starter 플랜에 있어서 MCP 호출이 한 달에 몇 번밖에 안 된다. 스펙 문서에 없는 값이 꼭 필요할 때만, 먼저 물어보고 한 번에 필요한 노드만 호출한다.
스크린샷이나 스펙 속 문구는 코드에 직접 쓰지 않고 언어 파일로 옮긴다.

## 디자인 토큰 (`src/index.css`의 `@theme`)

**색·간격·모서리·글자 크기·그림자는 반드시 토큰 클래스만 쓴다.** 카드 크기, 히어로 위치, 1920 기준 레이아웃 치수처럼 컴포넌트 고유 크기는 임의 값(`w-[500px]`)을 허용한다.

| Figma 변수                                   | Tailwind 테마 변수                                                                                                                                                                   | 클래스 예                                                                 |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| 색상 (`color/...`)                           | `--color-bg-page`, `--color-text-accent`, `--color-border-default` …                                                                                                                 | `bg-bg-page`, `text-text-accent`, `border-border-default`                 |
| `spacing/2xs`~`2xl` (5·10·15·20·40·80·120)   | `--spacing-ds-2xs` … `--spacing-ds-2xl`                                                                                                                                              | `gap-ds-sm`, `p-ds-md`, `mt-ds-xl`                                        |
| `radius/sm` 5, `radius/md` 20, `radius/full` | `--radius-sm`, `--radius-md`, (`rounded-full` 기본값)                                                                                                                                | `rounded-sm`, `rounded-md`                                                |
| 타이포그래피 (DESIGN-SPEC 1장)               | `--text-{이름}` + `--text-{이름}--line-height`. 이름: `display-script` `hero-script` `hero-title` `display-title` `nav` `h1` `h2` `body-lg` `body-md` `body-sm` `label-md` `caption` | `text-h1 font-light`, `text-body-lg font-medium` (굵기는 `font-*`로 따로) |
| 폰트                                         | `--font-sans`, `--font-display`, `--font-script`                                                                                                                                     | `font-display`, `font-script`                                             |
| layout page 1920 · content 1580 · column 500 | `--container-page`, `--container-content`, `--container-column`                                                                                                                      | `max-w-content`, `w-column`                                               |
| Effect/Glow (0 0 25px)                       | `--text-shadow-glow`, `--drop-shadow-glow`                                                                                                                                           | `text-shadow-glow`, `drop-shadow-glow`                                    |

- 색상 값: `bg/page` #0F0E0E · `bg/thumbnail` rgb(0 0 0 / 0.65) · `bg/chip-active` rgb(255 154 187 / 0.05) · `bg/track` rgb(171 161 164 / 0.25) · `bg/progress` #FDD2E0 · `accent/glow` #FF92B6 · `text/primary` #FFF6F9 · `text/secondary` #FDD2E0 · `text/accent` #FF9ABB · `text/muted` #ABA1A4 · `icon/default` #FDD2E0 · `icon/accent` #FF9ABB · `border/default` #FDD2E0 · `border/accent` #FF9ABB
- Glow 색: rgb(255 246 249 / 0.6)
- 알약형(Chip·Tag) 호버는 선택된 칩과 같은 스타일(`border/accent`·`text/accent`·`bg/chip-active`)로 바뀐다. 클래스 묶음은 `src/components/common/pillHover.ts`. 같은 모양의 컴포넌트를 새로 만들면 이것을 쓴다.
- 투명도가 있는 색은 `rgb(r g b / a)` 형식으로 쓴다. 값은 `docs/design/DESIGN-SPEC.md`가 기준이다.
- 간격 토큰은 `ds-` 접두사를 붙인다. 접두사 없이 `--spacing-sm`으로 두면 Tailwind 기본 `max-w-sm`·`max-w-md` 등이 15px·20px로 바뀌는 것을 1단계에서 확인했다. 모서리(`--radius-sm`, `--radius-md`)는 Tailwind 기본값을 의도적으로 덮어쓴다.
- 반응형은 나중에 같은 테마 변수 값을 미디어쿼리에서 바꾸는 방식으로 추가한다.

## 반응형

데스크톱(1280 이상, 시안 1920)이 기준이다. 작은 화면은 **값을 덮어쓰는 방식**으로 만든다.

- 구간: 태블릿 1280 미만(`max-xl:`), 모바일 768 미만(`max-md:`). 가로로 돌린 휴대폰(가로 방향 + 높이 512 미만)은 히어로만 더 줄인다.
- 글자 크기·히어로 배율(`--hero-scale`)은 `src/index.css`의 미디어쿼리에서 토큰 값만 바꾼다.
- 가로로 나란히 있던 것은 좁아지면 세로로 쌓는다: About 두 열 → 한 열, 이력 "라벨 | 내용" → 라벨 아래 내용, 이력 줄 "날짜 · 내용" → 날짜 아래 내용(모바일), 카드 3열 → 2열 → 1열, 키워드 칩 세로 목록 → 가로 줄바꿈.
- 1280~1919 구간은 데스크톱 배치를 유지하되 About 여백·간격을 `clamp()`로 줄이고, 카드·툴 막대는 칸에 맞춰 줄어든다.
- 확인할 크기: 375×812, 812×375, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080 — 가로 스크롤(넘침)이 없어야 한다.

## 폰트

- 본문 `--font-sans`: Pretendard (CDN). Figma 파일에는 Noto Sans KR로 임시 지정돼 있지만 코드는 Pretendard를 쓴다.
- 영문 장식 `--font-display`: Italiana (Google Fonts)
- 스크립트 장식 `--font-script`: Pinyon Script (Google Fonts). 원본 Edwardian Script ITC는 웹 라이선스 확인 전까지 쓰지 않는다.

## 컴포넌트 (Figma 컴포넌트 ↔ React)

| Figma                   | React             | props                                                                               |
| ----------------------- | ----------------- | ----------------------------------------------------------------------------------- |
| GNB                     | `Header`          | activeSection, items, onNavigate, onLogoClick, logoLabel, rightSlot(언어 토글 자리) |
| Nav Item                | `NavItem`         | label, active, onClick                                                              |
| Logo                    | `Logo`            | —                                                                                   |
| Filter Chip             | `Chip`            | label, active, onClick                                                              |
| Tag                     | `Tag`             | label                                                                               |
| Project Card            | `ProjectCard`     | project. 클릭하면 상세로 이동                                                       |
| Hero Title              | `HeroTitle`       | year, name, title                                                                   |
| Scroll Indicator        | `ScrollIndicator` | label                                                                               |
| About Headline          | `AboutHeadline`   | before, highlight, after                                                            |
| Timeline Item           | `TimelineItem`    | date, content, detail?                                                              |
| Skill Bar               | `SkillBar`        | skill, value(0–100)                                                                 |
| Background/Ambient Glow | `AmbientGlow`     | —                                                                                   |

- 컴포넌트는 문구를 props로 받는다. 컴포넌트 안에서 `useT()`를 직접 부르지 않고, 섹션·페이지에서 읽어 넘긴다.
- SVG(로고, 별, 화살표)는 기존 `svgr` 설정으로 컴포넌트 import한다.
- 공통 컴포넌트는 `src/components/common/`, 섹션은 `src/components/sections/`에 둔다. 개발 서버에서 `/dev/components`로 공통 컴포넌트를 한 화면에서 볼 수 있다(배포 결과물에는 없음).
- 헤더는 고정(`fixed`)이라 섹션 위쪽 여백은 시안 값에 헤더 높이 102를 더한다(About 180 → 282, Project 115 → 217).

## 화면 요구사항

1. **원페이지 구조**: 메뉴(About / Project / Contact)는 긴 페이지 한 장 안의 섹션 바로가기다. 클릭하면 해당 섹션으로 부드럽게 스크롤하고, 스크롤 위치에 따라 메뉴 Active가 바뀐다(`useActiveSection`, IntersectionObserver).
2. **카테고리 필터**: ALL + `siteConfig.categories`. 클라이언트에서 필터링한다.
3. **프로젝트 상세**: 카드를 클릭하면 `/projects/:slug`로 이동한다. 디자인이 나오기 전까지는 기본 레이아웃(제목, 카테고리, 썸네일, 마크다운 본문)으로 만든다.
4. **한·영 전환**: 모든 화면 문구와 프로젝트 글이 현재 언어를 따른다.
5. **프로젝트 페이지 넘김**: 한 페이지 개수(PC 1280 이상 6개 · 태블릿 4개 · 모바일 3개)를 넘으면 Swiper로 페이지를 나누고 아래 점으로 넘긴다. 드래그·스와이프·키보드 ←→도 된다. 페이지 높이는 가장 긴 페이지에 고정(넘길 때 화면이 밀리지 않게). 필터를 바꾸면 첫 페이지로.
6. **헤더**: 모든 화면에서 맨 위 고정, 불투명한 `bg/page` 배경(아래 내용이 비치지 않게).
7. **첫 화면 스냅**: Home에서 조금만 스크롤해도 About 맨 위까지 부드럽게 이동(`useHomeSnap`). 그 아래는 자유 스크롤.

---

## 프로젝트 업로드: GitHub Discussions CMS

사이트 주인은 **프로젝트 글**은 코드를 고치지 않고 GitHub Discussions에 글을 쓰고 고치는 것만으로 올리고 수정한다.
이름·연락처·소개·이력은 Secret `SITE_PRIVATE_JSON`으로, 화면 문구와 링크는 `src/config/site.config.ts`, `src/locales/*.ts`를 GitHub 웹 편집기로 고쳐서 바꾼다(`README.md`에 방법을 적는다).

### 저장소 준비 (사람이 한 번만 할 일 — 가이드에도 적는다)

- 저장소는 **공개(public)**. 비공개면 글에 올린 이미지가 방문자에게 안 보인다.
- Settings → Features에서 Discussions 켜기
- Discussions 카테고리 `Projects`(slug `projects`)를 **Announcement 형식**으로 만든다 → 관리자만 새 글 작성 가능
- 사이트 주인이 저장소 소유자가 아니면, 사이트 주인을 **Maintain 이상 권한의 collaborator**로 초대한다. 그래야 Announcement 카테고리에 글을 쓸 수 있다.
- Settings → Pages → Source를 "GitHub Actions"로
- `site.config.json`의 `github` 값을 채운다. (Actions 변수는 따로 만들지 않는다)

### 동작 흐름

1. 사이트 주인이 `Projects` 카테고리에서 새 글을 쓴다(양식 템플릿, 이미지는 끌어다 놓기).
2. 글을 쓰거나, 고치거나, 닫거나, 지우면 GitHub Actions가 실행된다.
3. `scripts/fetch-projects.mjs`가 글을 읽어 `src/assets/data/projects.json`을 만든다.
4. 빌드 후 GitHub Pages에 배포한다. 1~2분 뒤 사이트에 반영된다.

방문자 브라우저는 GitHub API를 부르지 않는다. 데이터를 빌드할 때 JSON으로 만들어 넣으므로 API 호출 제한과 토큰 노출 걱정이 없다.

### 보안 규칙 (필수)

- 빌드 스크립트는 아래 조건을 **모두** 만족하는 글만 가져온다.
  - 카테고리가 `projects`
  - 작성자가 `site.config.json`의 `github.siteOwner`와 같다. 예외로 `github-actions` 봇(이 저장소의 `예시 글` 워크플로)이 쓴 글도 가져온다
  - 닫히지 않은 글(`closed == false`). 닫기 = 숨기기, 다시 열기 = 공개.
- `siteOwner`가 비어 있으면 글을 하나도 가져오지 않고 경고한다(누구 글이든 통과하는 상황을 막는다).
- 댓글은 가져오지 않는다.
- 본문 마크다운은 `rehype-sanitize`로 정리해서 렌더링한다.
- 빌드에는 Actions 기본 `GITHUB_TOKEN`만 쓴다. 개인 토큰은 만들지 않는다.

### 글쓰기 양식 (`.github/DISCUSSION_TEMPLATE/projects.yml`)

파일 이름이 카테고리 slug(`projects`)와 같아야 한다. 글 제목 = 프로젝트 제목(한국어). 필드(라벨은 아래 그대로):

- `주소 이름 (slug)`: input, 필수. 영문 소문자·숫자·`-`만
- `카테고리`: dropdown, `multiple: true`, 필수. 옵션이 사이트 필터 버튼의 기준
- `한 줄 설명`: input, 필수 (카드에 표시)
- `태그`: input. 쉼표로 구분 (비우면 카테고리를 태그로 사용)
- `썸네일`: textarea, 필수. 이미지 1장 끌어다 놓기
- `정렬 순서`: input. 숫자, 작을수록 앞 (비우면 최신순)
- `본문`: textarea, 필수. 마크다운, 이미지 여러 장 가능
- `제목 (EN)`, `한 줄 설명 (EN)`: input, 선택
- `본문 (EN)`: textarea, 선택

파싱 규칙:

- 양식으로 쓴 본문은 `### 라벨` 제목 아래에 값이 들어간다. 이 제목 기준으로 자른다.
- 선택하지 않은 칸은 `_No response_`로 들어오므로 빈 값으로 처리한다.
- 다중 선택 dropdown 값은 `UX·UI, BX`처럼 쉼표로 이어서 들어온다. 쉼표로 나누고 앞뒤 공백을 지운다. 양식의 옵션에 없는 값은 경고 후 버린다.
- 글을 **수정할 때는 양식이 다시 뜨지 않고 마크다운 원문이 열린다.** 제목 줄(`###`)이 지워지거나 바뀐 글은 해당 칸을 빈 값으로 처리하고, 빌드 로그에 어느 글의 어느 칸이 깨졌는지 경고한다. 빌드는 실패시키지 않는다.

### 빌드 스크립트 (`scripts/fetch-projects.mjs`)

- 새 의존성 없이 Node 내장 `fetch`로 GitHub GraphQL API를 호출한다.
- 설정은 `site.config.json`을 `fs`로 읽어서 쓴다(`owner`, `repo`, `siteOwner`). 환경변수는 `GITHUB_TOKEN`과 Actions 기본값 `GITHUB_REPOSITORY`만 쓴다. Actions에서는 `GITHUB_REPOSITORY`가 우선이고, 저장소 주인이 `owner`와 다르면(복사본) 그 주인을 `siteOwner`로 본다.
- `repository.discussionCategory(slug: "projects")`로 카테고리 id를 얻고, 그 카테고리의 discussions를 페이지네이션으로 전부 가져온다(title, body, author.login, closed, number, createdAt, updatedAt).
- 보안 조건으로 거르고 `Project` 타입으로 변환한다.
  ```ts
  // src/types/project.types.ts
  export interface LocalizedText {
    ko: string;
    en: string | null;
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
  ```
- 썸네일 칸의 마크다운 이미지나 `<img src>`에서 첫 URL을 뽑는다.
- 본문의 `<img ... src="..." alt="...">` 태그(GitHub에 이미지를 끌어다 놓으면 생김)는 마크다운 이미지 `![alt](src)`로 바꿔 저장한다. 상세 페이지는 HTML을 렌더링하지 않으므로(rehype-raw 없음) 이 변환이 없으면 본문 이미지가 안 보인다.
- slug가 비었거나, 형식이 틀렸거나, 겹치면 `project-{번호}`로 대체하고 경고한다.
- 정렬: `order`가 있는 글을 숫자순으로 먼저, 나머지는 `createdAt` 최신순.
- 결과는 `src/assets/data/projects.json`에 저장한다(gitignore 대상).
- 토큰이 없으면(로컬 개발) `projects.sample.json`을 복사해 쓰고 안내 메시지를 출력한다. 샘플에는 실제 인물 정보를 넣지 않는다.
- 처음 클론하면 `projects.json`이 없어서 에디터에 import 에러가 보일 수 있다. `npm run dev`를 한 번 실행하면(`predev`) 생긴다. `docs/DEVELOPMENT.md`에 한 줄로 적어 둔다.

### package.json 스크립트 (추가만)

- `"fetch:projects": "node scripts/fetch-projects.mjs"`
- `"predev": "npm run fetch:projects"`, `"prebuild": "npm run fetch:projects"`
- `"postbuild": "node -e \"require('fs').copyFileSync('dist/index.html','dist/404.html')\""` — GitHub Pages에서 상세 페이지 새로고침 시 404 방지. 로컬과 Actions에서 똑같이 동작한다.

### GitHub Actions (`.github/workflows/deploy.yml`)

- 트리거: `push`(main), `discussion`(created, edited, deleted, closed, reopened, category_changed), `workflow_dispatch`
- `concurrency`로 배포가 겹치지 않게 한다.
- 단계: checkout → Node 설치 → `npm ci` → `npm run build`(prebuild·postbuild 포함) → `actions/upload-pages-artifact` → `actions/deploy-pages`
- 권한: `contents: read`, `discussions: read`, `pages: write`, `id-token: write`
- 빌드 단계 `env`에는 `GITHUB_TOKEN`만 넘긴다. 나머지 설정은 `site.config.json`에서 읽는다.

### GitHub Pages 경로

- 저장소 이름이 `아이디.github.io`가 아니면 Vite `base`를 `/저장소이름/`으로, 라우터 `basename`도 같게 맞춘다.
- `vite.config.ts`는 `GITHUB_REPOSITORY`(Actions)의 저장소 이름, 없으면 `site.config.json`의 `github.repo`로 `base`를 정하고, 라우터는 `import.meta.env.BASE_URL`을 `basename`으로 쓴다.

### 사이트 주인용 설명서 (`README.md`)

비개발자용으로 짧게 쓴다. 로컬 실행 같은 개발 내용은 `docs/DEVELOPMENT.md`에 쓴다:

- 새 프로젝트 올리기 / 수정하기 / 숨기기(닫기) / 다시 보이기
- 이미지 넣는 법, slug 정하는 법, 영어 칸은 선택이라는 것
- **수정할 때 `###`로 시작하는 제목 줄은 지우거나 바꾸지 말 것**
- 이름·연락처·이력 바꾸는 법: Secret `SITE_PRIVATE_JSON` 수정 → Actions에서 사이트 배포 다시 실행
- 화면 문구·SNS 링크 바꾸는 법: GitHub에서 `src/locales/ko.ts`, `en.ts`, `src/config/site.config.ts` 파일의 연필(편집) 버튼 → 따옴표 안의 글자만 고치기 → Commit
- 여기 넣은 정보는 누구나 볼 수 있다는 것
- 반영까지 1~2분, 안 바뀌면 Actions 탭에서 확인하는 법

---

## 미정 (확인 필요)

- 섹션 전환 방식: 세로 스크롤인지, 오른쪽으로 넘기는(가로 스와이프) 방식인지. 확정 전까지 세로 스크롤.
- 디자인이 아직 없는 화면: Contact 섹션, 프로젝트 상세, 언어 전환 토글 (헤더 배경은 불투명 검정으로 결정)

## 작업 순서

한 번에 다 만들지 않고, 단계마다 멈춰서 보고한다. `npm run dev`로 띄워 `docs/design/screens/`의 스크린샷과 비교한다.

1. 초기 설정 정리(위 1단계 1~4번) + `@theme` 토큰(`DESIGN-SPEC.md` 1장 값) + 폰트
2. `site.config.json` + `site.config.ts` + 언어 파일(ko 문구 옮기기, en 번역) + `useT` + 공통 컴포넌트
3. 메인 원페이지(Home / About / Project 섹션, 앵커 스크롤, 필터, 언어 토글). 데이터는 `projects.sample.json`
4. 프로젝트 상세 페이지 (`react-markdown`, `rehype-sanitize` 설치)
5. Discussions CMS: 양식 템플릿 → 빌드 스크립트 → Actions 배포 → 업로드 가이드

커밋할 때 Husky가 lint를 돌리므로 lint 오류는 그 단계 안에서 고친다. 비밀값(.env)은 커밋하지 않는다.
