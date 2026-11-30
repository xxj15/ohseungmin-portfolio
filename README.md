# 오승민 · Strategy Portfolio

전략 컨설팅 지원용 웹 포트폴리오. 사이트: https://ohseungmin.vercel.app/ (예전 주소 https://xxj15.github.io/ohseungmin-portfolio/ 는 같은 경로의 새 주소로 자동 이동)

## 로컬 실행

Node 24가 필요합니다(`.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # 빌드 후 Playwright 테스트 (설치된 Chrome 사용)
```

## 콘텐츠 수정

문구와 수치는 전부 `src/data/`에 있습니다. 화면 코드는 고칠 필요가 없습니다.

- 홈 공용(히어로 · credential line · 분석 방식 · 리서치 갤러리 · 소개 · 연락처): `src/data/site.ts`
- 홈 Work 섹션(Featured 3 · Additional 5 요약, 한화솔루션 영업이익 막대): `src/data/work.ts`
- 케이스 8개 상세: `src/data/cases/*.ts` (순서는 `src/data/cases/index.ts`, 홈 Work 순서와 같음)
- 리포트 표지 썸네일: `public/reports/covers/*.jpg` (PDF 첫 페이지, 가로 1440px로 추출해 고해상도 화면 대응)

영문·숫자 Inter와 한글 Pretendard 1.3.9는 `public/fonts/`에서 로컬 제공하며, 각 디렉터리에 배포 라이선스를 포함합니다. 글꼴 CDN 연결 없이 동일한 서체를 불러옵니다.

문구 규칙: 섹션 제목은 명사, 케이스 제목은 명사형, 설명은 사실 서술. 말 거는 문장과 대시(—)는 쓰지 않습니다(`tests/data.spec.ts`가 검사).

## 자료 추가 (넣으면 자동으로 나타남)

| 자료 | 파일 위치 | 데이터 |
|---|---|---|
| 리포트 PDF | `public/reports/<파일>.pdf` | `site.ts`의 `research[].pdf: '/reports/<파일>.pdf'`. 케이스 상세에도 보이려면 해당 케이스 파일의 DELIVERABLE 사실에 `links: [{ text: '리포트 18p (PDF) ↗', href: '/reports/<파일>.pdf' }]`(매크로는 링크 2개), 한화솔루션은 결과 블록 `pdf`에도 |
| 이력서 PDF | `public/<파일>.pdf` | `site.ts`의 `contact.resumePdf: '/<파일>.pdf'` → 상단 메뉴 버튼 + 소개의 연락처 묶음 |
| 이메일 · LinkedIn | — | `site.ts`의 `contact.email`, `contact.linkedin` → 소개 섹션의 연락처 묶음에 표시 |

`tests/data.spec.ts`의 "site 현재 상태" 테스트는 지금 데이터 상태를 그대로 적어 두므로, 자료를 넣으면 함께 고칩니다. 이력서를 넣으면 `tests/filled.spec.ts`는 지웁니다.

IM 상세는 기존 `/work/confidential-im/` 주소를 유지합니다. 전달받은 장표 두 장만 `public/images/im-ebd.webp`, `im-cash-cycle.webp`에 넣고 출처·각주·원본 표기를 보존했습니다. IM 전체 PDF와 수정 메모는 포함하지 않습니다. 두 장표의 `Strictly Confidential` 표기에 따른 외부 공개 범위는 배포 전에 확인합니다.

RFHIC는 2026.11.26 기준 SWIC W팀 공동 리포트입니다. 개인 역할은 통신 매출 추정 중심 참여로 표시하고, 차트의 E 표기·미계약 신규 매출 가정·팀 투자의견을 함께 유지합니다.

## 배포

`main`에 push하면 Vercel이 빌드해서 https://ohseungmin.vercel.app 에 올립니다(Vercel 프로젝트 `ohseungmin`, 환경 변수 `ASTRO_SITE`). GitHub Pages에는 예전 주소 이동용 `redirect/`만 올라갑니다(`.github/workflows/deploy.yml`).
