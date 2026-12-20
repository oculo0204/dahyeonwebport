# Portfolio

디자이너 포트폴리오 웹사이트. Vite + React 19 + TypeScript + Tailwind CSS v4로 만든 정적 사이트이고, GitHub Pages에 배포한다.

작업 규칙과 구조는 [`CLAUDE.md`](./CLAUDE.md), 디자인 값은 [`docs/design/DESIGN-SPEC.md`](./docs/design/DESIGN-SPEC.md)를 본다.

## 시작하기

```bash
npm install
npm run dev     # 개발 서버
npm run build   # 배포용 빌드 (dist/)
npm run lint
```

개발 서버에서 `/dev/components`를 열면 공통 컴포넌트를 한 화면에서 볼 수 있다.

## 개인정보 (About 내용 전부)

이름·생년월일·연락처·헤드라인·키워드·학력·수상·경력·자격증·툴 숙련도는 저장소에 올리지 않는다. 형식은 `src/config/private.example.json`을 본다.

- 로컬: `src/config/private.example.json`을 `src/config/private.json`으로 복사해서 실제 값을 채운다. 이 파일은 `.gitignore`에 들어 있다. 없으면 `▨▨▨` 자리표시 값으로 보인다.
- 배포: 저장소 Settings → Secrets and variables → Actions → **New repository secret**
  - Name: `SITE_PRIVATE_JSON`
  - Secret: `private.json` 내용 전체를 붙여 넣는다
  - 내용을 바꾸려면 Secret을 수정(Update)한 뒤 Actions에서 Deploy를 다시 실행한다(Run workflow)
  - 항목이 빠진 JSON이면 배포가 실패하고 Actions 로그에 빠진 항목 이름이 나온다
- 사이트에 보여 주는 정보이므로 배포된 사이트에서는 누구나 볼 수 있다. Secret은 저장소(코드)에 남지 않게 해 줄 뿐이다.

## 배포

`main`에 push하면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해서 GitHub Pages에 올린다. 저장소 Settings → Pages → Source는 **GitHub Actions**로 둔다.

## 폴더 구조

```
site.config.json        # GitHub 정보·카테고리
src/
├── app/                # 라우터, App
├── pages/              # main(원페이지), project(상세), dev(컴포넌트 미리보기)
├── components/         # common(공통 컴포넌트), sections(섹션), project(상세용)
├── config/             # site.config.ts, private.*.json(개인정보)
├── locales/            # ko.ts, en.ts
├── hooks/ stores/ types/
└── assets/             # icons, data(projects.sample.json)
docs/design/            # 디자인 스펙 (스크린샷은 로컬 전용)
```
