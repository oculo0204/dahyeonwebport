# 개발 문서

Vite + React 19 + TypeScript + Tailwind CSS v4로 만든 정적 사이트. 프로젝트 글은 GitHub Discussions에서 가져오고 GitHub Pages에 배포한다.
사이트 주인용 설명서는 [`README.md`](../README.md), 작업 규칙은 [`CLAUDE.md`](../CLAUDE.md), 디자인 값은 [`DESIGN-SPEC.md`](./design/DESIGN-SPEC.md)를 본다.

## 로컬 실행

Node.js 22(배포 환경과 같은 버전)가 필요하다.

```bash
npm install
npm run dev
```

http://localhost:5173 을 연다.

- `src/config/private.example.json`을 `src/config/private.json`으로 복사해 실제 값을 채운다(gitignore). 없으면 `▨▨▨`로 보인다.
- 로컬에서는 토큰이 없으므로 `projects.sample.json`의 샘플 프로젝트가 보인다.
- 처음 클론하면 `src/assets/data/projects.json`이 없어 에디터에 import 에러가 보일 수 있다. `npm run dev`를 한 번 실행하면 생긴다.

| 명령어                   | 하는 일                                                     |
| ------------------------ | ----------------------------------------------------------- |
| `npm run dev`            | 개발 서버. `/dev/components`에서 공통 컴포넌트를 볼 수 있다 |
| `npm run lint`           | 코드 검사                                                   |
| `npm run build`          | `dist/`에 배포용 파일 생성                                  |
| `npm run preview`        | 빌드 결과 확인. http://localhost:4173/저장소이름/           |
| `npm run fetch:projects` | `projects.json` 생성. `dev`와 `build` 전에 자동 실행        |

## 프로젝트 글이 사이트에 올라가는 과정

1. Discussions `Projects` 카테고리의 글이 바뀌면 `.github/workflows/deploy.yml`이 실행된다.
2. `scripts/fetch-projects.mjs`가 글을 읽어 `src/assets/data/projects.json`(gitignore)을 만든다.
3. 빌드해서 GitHub Pages에 올린다.

- `site.config.json`의 `github.siteOwner`가 쓴, 닫히지 않은 글만 가져온다.
- 예외로 `github-actions` 봇이 쓴 글도 가져온다. Actions의 `예시 글`(`examples.yml`, `scripts/example-posts.mjs`)이 예시 8개를 넣고 지운다.
- 글의 형식이 잘못되면 Actions에 경고를 남기고 계속한다. API 호출이 실패하면 빌드를 멈춰 기존 사이트를 유지한다.
- `Projects` 카테고리가 없으면 빌드를 멈추고, 지금 있는 카테고리 이름을 오류에 적는다.
- 글쓰기 양식은 `.github/DISCUSSION_TEMPLATE/projects.yml`이다. 라벨을 바꾸면 스크립트의 `LABELS`도 같이 바꾼다.
- 카테고리(필터 버튼)는 이 양식의 `options`가 단일 출처다. 같은 스크립트가 읽어 `src/assets/data/categories.json`(gitignore)을 만든다.
- 저장소 주인이 Discussions의 `카테고리 설정` 글을 고치면 `category.yml`이 실행된다. `scripts/edit-category.mjs`가 글의 목록을 양식에 옮기고, `main`에 커밋한 뒤 Deploy를 실행한다. 양식 파일을 직접 고치면 다음에 이 글을 고칠 때 덮어써진다.
- 웹이나 Actions에서 바뀐 뒤에는 로컬에서 `git pull`을 먼저 한다.

## 배포

`main`에 push, Discussions 글 변경, Actions에서 직접 실행(Run workflow)할 때 배포된다. 개인정보는 Secret `SITE_PRIVATE_JSON`에서 `scripts/write-private.mjs`가 만든다. 맨 바깥 키가 빠지면 실패하고, 안쪽 키는 검사하지 않는다.

Actions에서는 지금 저장소의 주인과 이름을 자동으로 쓰므로, 복사한 저장소에서 `site.config.json`을 고치지 않아도 된다. 단, 저장소가 조직(organization) 소유면 글쓴이를 알 수 없으니 `owner`와 `siteOwner`를 직접 채운다. 로컬 빌드(`npm run build`)는 `site.config.json`의 `repo`를 경로로 쓴다.

## 바꿀 곳

| 내용                                   | 파일                                                   |
| -------------------------------------- | ------------------------------------------------------ |
| 카테고리                               | `.github/DISCUSSION_TEMPLATE/projects.yml`의 `options` |
| SNS 링크, 히어로 연도, About 배경 사진 | `src/config/site.config.ts`                            |
| 화면 문구                              | `src/locales/ko.ts`, `en.ts`                           |
| 색, 글자 크기, 간격                    | `src/index.css`의 `@theme`                             |

About 배경 사진은 `src/assets/images/`에 넣고 `site.config.ts`에서 import해 `aboutPhotoUrl: aboutPhoto as string | null`로 넣는다.

## 폴더 구조

```
site.config.json        # GitHub 정보
src/
├── app/                # 라우터, App
├── pages/              # main(원페이지), project(상세), dev(컴포넌트 미리보기)
├── components/         # common, sections, project(목록 넘김·상세 본문)
├── config/             # site.config.ts, private.ts, private.example.json
├── locales/            # ko.ts, en.ts
├── hooks/ stores/ types/
├── assets/             # icons, data(projects.sample.json, projects.json)
└── index.css           # 디자인 토큰, 반응형 값
scripts/                # fetch-projects.mjs, github.mjs, example-posts.mjs, categories.mjs, edit-category.mjs, write-private.mjs
.github/                # 글쓰기 양식, 배포 워크플로
docs/design/            # 디자인 스펙 (스크린샷은 로컬 전용)
```
