# ⚙️ 문서 자동 생성

이 Gulp 작업은 각 스크립트에 적힌 [JSDoc](https://jsdoc.app/) 주석을 읽어서 루트 `README.md`와 카테고리별 `README.md`를 자동으로 만들어요. 스크립트 설명의 한국어 번역은 [`descriptions-ko.json`](descriptions-ko.json)에서 관리해요.

`.automation` 디렉터리에서 아래 명령을 실행하세요.

```bash
npm run default   # lint, validate, build를 차례로 실행
npm run lint      # 코드 검사만 실행
npm run validate  # 문서 정보 검사만 실행
npm run build     # README 생성만 실행
```

## 🧼 코드 검사

```bash
npm run lint
```

플랫 설정 파일인 [`eslint.config.mjs`](eslint.config.mjs)와 [ESLint 10](https://eslint.org/)을 사용해 코드 오류와 서식을 검사해요.

- `Parser options`: 구형 JavaScript 문법을 쓰는 ExtendScript 환경 설정
- `Global variables`: After Effects ExtendScript에서 기본으로 제공하는 전역 변수
- `Rules`: 저장소에서 사용하는 코드 서식 규칙

## 🔎 문서 정보 검사

```bash
npm run validate
```

각 스크립트의 `@name` 값이 파일명과 정확히 맞는지 검사해요. 파일명의 밑줄(`_`)은 공백으로 바꿔서 비교해요.

또한 모든 `@name`에 대응하는 한국어 설명이 `descriptions-ko.json`에 등록되어 있는지도 확인해요. 새 스크립트를 추가했다면 README를 빌드하기 전에 번역문부터 넣어야 해요.

## 📝 README 만들기

```bash
npm run build
```

루트 `README.md`와 각 카테고리의 `README.md`는 [Handlebars](https://handlebarsjs.com/) 템플릿으로 생성돼요.

- `@name`: 스크립트 이름과 링크 생성에 사용
- `@version`: 문서에 표시할 스크립트 버전
- `@description`: 한국어 번역이 없을 때 확인용으로 쓰는 원문 설명
- `descriptions-ko.json`: 실제 README에 출력할 한국어 설명

카테고리 이름과 이모지는 `gulpfile.js` 상단의 `categoryNamesKo`, `categoryEmojis` 맵에서 관리해요. 새 카테고리 폴더를 추가했다면 두 맵에도 항목을 넣어야 루트 목록과 카테고리 제목이 제대로 표시돼요.

GitHub용 Markdown을 그대로 쓸 수 있어요.

- 링크는 각 스크립트의 `@name`을 기준으로 만들어져요.
- 한국어 설명 안에서는 백틱을 사용해 메뉴명, 속성명, 코드 조각을 인라인 코드로 표시할 수 있어요.
- `[!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!CAUTION]`, `[!IMPORTANT]` 형식의 GitHub 알림 블록도 사용할 수 있어요.
