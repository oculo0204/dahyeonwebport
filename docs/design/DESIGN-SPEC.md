# 디자인 스펙 (PC 1920 기준)

Figma 디자인 시스템 파일에서 옮겨 적은 값이다. **구현은 이 문서와 `screens/` 스크린샷을 기준으로 한다.** Figma MCP는 이 문서에 없는 값을 확인할 때만 쓴다.

- Figma: https://www.figma.com/design/EHa8klbUkygBQNGcA0UVKk (Foundations 3-2 · Components 2-3 · Home 6-3 · About 6-48 · Project 6-188)
- 스크린샷: `screens/home.png`, `about.png`, `project.png`, `foundations.png`, `components.png` (축소본이라 치수는 이 문서 값을 따른다)
- 아이콘 SVG: `src/assets/icons/` (logo, star, chevron, underline-brush). 모두 `currentColor`라서 `text-*` 클래스로 색을 정한다.

---

## 1. 토큰

### 색상

| 토큰                   | 값                        | 용도                 |
| ---------------------- | ------------------------- | -------------------- |
| `color/bg/page`        | `#0F0E0E`                 | 페이지 배경          |
| `color/bg/thumbnail`   | `rgb(0 0 0 / 0.65)`       | 썸네일 자리          |
| `color/bg/chip-active` | `rgb(255 154 187 / 0.05)` | 선택된 칩 배경       |
| `color/bg/track`       | `rgb(171 161 164 / 0.25)` | 스킬 바 트랙         |
| `color/bg/progress`    | `#FDD2E0`                 | 스킬 바 채움         |
| `color/accent/glow`    | `#FF92B6`                 | 앰비언트 글로우      |
| `color/text/primary`   | `#FFF6F9`                 | 기본 텍스트          |
| `color/text/secondary` | `#FDD2E0`                 | 보조 텍스트, 칩      |
| `color/text/accent`    | `#FF9ABB`                 | 활성 메뉴, 섹션 라벨 |
| `color/text/muted`     | `#ABA1A4`                 | 부가 설명            |
| `color/icon/default`   | `#FDD2E0`                 | 로고                 |
| `color/icon/accent`    | `#FF9ABB`                 | 별                   |
| `color/border/default` | `#FDD2E0`                 | 칩·태그 테두리       |
| `color/border/accent`  | `#FF9ABB`                 | 선택된 칩 테두리     |

### 간격 · 모서리 · 레이아웃

- spacing: `2xs` 5 · `xs` 10 · `sm` 15 · `md` 20 · `lg` 40 · `xl` 80 · `2xl` 120
- radius: `sm` 5 · `md` 20 · `full` 999
- layout: page 1920 · content 1580 · margin 170 · grid gutter 40 · column 500

### 타이포그래피

줄 높이 "normal"은 Figma의 Auto다.

| 스타일              | 폰트                   | 크기/줄높이  | 용도                  |
| ------------------- | ---------------------- | ------------ | --------------------- |
| Display/Script      | script (Pinyon Script) | 320 / normal | 섹션 배경 장식 타이틀 |
| Display/Hero Script | script                 | 200 / 1      | 히어로 이름           |
| Display/Hero Title  | display (Italiana)     | 110 / 1      | 히어로 "Portfolio"    |
| Display/Title       | display                | 48 / normal  | 히어로 연도           |
| Nav/Menu            | display                | 30 / normal  | 메뉴                  |
| Heading/H1 Light    | sans Light(300)        | 42 / 48      | About 헤드라인        |
| Heading/H1 Bold     | sans Bold(700)         | 42 / 48      | 헤드라인 강조어       |
| Heading/H2          | sans SemiBold(600)     | 26 / 36      | 카드 제목             |
| Body/L Bold         | sans Bold              | 20 / normal  | 섹션 라벨             |
| Body/L Medium       | sans Medium(500)       | 20 / normal  | 필터 칩               |
| Body/L Light        | sans Light             | 20 / normal  | 본문, 카드 설명, 이력 |
| Body/M Light        | sans Light             | 18 / normal  | 보조 설명             |
| Body/S Light        | sans Light             | 17 / 32      | 스킬 라벨             |
| Label/M Medium      | sans Medium            | 16 / normal  | 카드 태그             |
| Caption             | sans Light             | 16 / normal  | 스크롤 안내           |

letter-spacing은 모두 0.

### 효과

- Glow: `0 0 25px rgb(255 246 249 / 0.6)` — 텍스트는 text-shadow, SVG(별·로고 반짝이)는 `filter: drop-shadow(...)`
- Ambient Glow: 지름 1236 원, `radial-gradient(#FDD2E0, #FF92B6)`, `filter: blur(250px)`, opacity 0.35

---

## 2. 컴포넌트

### Logo

105×62, `logo.svg`, `text/icon-default`. 오른쪽 작은 반짝이(두 번째 path)에 Glow.

### Icon/Star

12×14, `star.svg`, `icon/accent`, Glow.

### NavItem

- 세로 정렬, 가운데, gap 3. 위에 Star, 아래 라벨(Nav/Menu). 높이 52.
- default: 라벨 `text/primary`, 별은 opacity 0(자리는 유지)
- active: 라벨 `text/accent`, 별 보임

### Header

- 너비 100%, padding 20 / 90, 가로 정렬 space-between, 세로 가운데
- 왼쪽 Logo, 가운데 메뉴(NavItem 3개, gap 120, 아래쪽 정렬), 오른쪽 105px 빈 자리(메뉴를 정가운데 두기 위함)

### Chip (필터·키워드)

- padding 11 / 20, radius full, 1px 테두리, 라벨 Body/L Medium, 높이 약 45
- default: 배경 없음, `border/default`, `text/secondary`
- active: `bg/chip-active`, `border/accent`, `text/accent`
- 칩 사이 gap 15

### Tag (카드 안)

padding 10 / 15, radius full, 1px `border/default`, Label/M Medium `text/secondary`. 태그 사이 gap 10.

### ProjectCard

- 너비 500, 세로 gap 20
- Thumbnail 500×281, radius md, `bg/thumbnail`(이미지는 cover)
- Info 세로 gap 15
  - Text 세로 gap 5: 제목 Heading/H2 `text/primary`, 한 줄 설명 Body/L Light `text/primary`
  - Tags 가로 gap 10
- 카드 전체가 상세 링크

### SkillBar

- 가로 gap 20, 세로 가운데
- 툴 이름 너비 100, Body/S Light `text/primary`
- 트랙 300×10, radius sm, `bg/track` / 채움 너비 = 300 × value/100, radius sm, `bg/progress`
- 점수 텍스트 너비 70, 오른쪽 정렬, Body/S Light (`{value}/100`)
- 목록 세로 gap 15

### TimelineItem

- 세로 gap 5
- 첫 줄 가로 gap 10, 세로 가운데: 날짜 · 점(2×2 원, `text/primary`) · 내용. 모두 Body/L Light `text/primary`
- 보조 설명(선택): Body/M Light `text/muted`, 왼쪽 들여쓰기 97
- 목록 세로 gap 12

### AboutHeadline

- 2줄 문장, Heading/H1 Light `text/secondary`. 강조어만 Heading/H1 Bold `text/primary`
- 강조어 위 가운데에 Star 2개(11×12, 서로 35px 간격, 강조어 윗변보다 12px 위)
- 둘째 줄 아래(텍스트 아래 5px)에 `underline-brush.svg`(314×23, `text/accent`, opacity 0.8), 왼쪽은 텍스트보다 10px 바깥

### HeroTitle (Home)

- 기준 상자 880×380, 안에서 절대 위치
- 연도: Display/Title `text/secondary`, (64, 0)
- 이름: Display/Hero Script `text/secondary` + Glow, (0, 55)
- "Portfolio": Display/Hero Title `text/accent` + Glow, (430, 255)
- 원본 시안의 "Portpolio" 철자는 오타로 보고 "Portfolio"를 쓴다(문구는 언어 파일)

### ScrollIndicator

- 세로 가운데 정렬, gap 26
- 안내 문구 Caption `text/secondary`
- `chevron.svg` 2개 겹쳐 놓기(174×23, 두 번째가 20px 아래), 색 `border/default`, 위 opacity 0.5 · 아래 0.8

---

## 3. 페이지 (원페이지의 섹션)

### Home 섹션 — 1920×1080

- 배경 `bg/page`, 세로 정렬 space-between, 가운데, padding-bottom 35
- Header(Active 없음) → HeroTitle(가운데) → ScrollIndicator

### About 섹션 — 1920×1390

- 배경 레이어(절대 위치, 아래부터)
  1. 인물 사진 전체 채우기, opacity 0.6 (사진 파일은 사이트 주인에게 받는다. 없으면 어두운 회색 그라데이션 자리)
  2. 위쪽 페이드 300px: `bg/page` → 투명(위→아래)
  3. 아래쪽 페이드 300px: 투명 → `bg/page`
  4. 장식 "About": Display/Script `text/secondary`, opacity 0.12, 위치 (64, 1013)
- Header(About Active)
- Main: 가로, padding-top 180, padding-left 200, gap 134
  - 왼쪽 열(세로 gap 120): AboutHeadline → 키워드 칩 목록(세로 gap 15, padding-left 10, Chip default)
  - 오른쪽 열(세로 gap 80, padding-top 10): 섹션 6개
    - 섹션 = 가로 gap 45: 라벨(Body/L Bold `text/accent`, 너비 150) + 항목 목록
    - INFORMATION: 텍스트 3줄(Body/L Light, gap 12)
    - EDUCATION · AWARD · EXPERIENCE · CERTIFICATE: TimelineItem 목록(AWARD는 보조 설명 있음)
    - TOOL: SkillBar 목록(gap 15)

### Project 섹션 — 너비 1920, 높이는 내용만큼

- AmbientGlow 절대 위치 (342, 579)
- 장식 "Project": Display/Script `text/secondary`, opacity 0.08, 위치 (1148, -40), 오른쪽이 잘려도 됨
- Header(Project Active)
- Main: 세로, 가운데, gap 80, padding-top 115, padding-bottom 200
  - 카테고리 필터(가로 gap 15): ALL(active) + 카테고리들
  - 그리드: 너비 1580, 3열(500), 열 gap 40, 행 gap 60

### 원페이지로 합칠 때

- Header는 섹션마다 넣지 말고 맨 위에 하나만 둔다(스크롤 시 고정 여부는 디자인 미정 → 우선 상단 고정, 배경 투명).
- 각 섹션에 `id="home" | "about" | "project" | "contact"`.

### 디자인 없음

Contact 섹션, 프로젝트 상세, 언어 전환 토글 → 위 토큰과 컴포넌트를 조합한 최소 레이아웃으로 만들고, 디자인이 나오면 교체한다.
