# 🌳 2027 소원나무 — 초미니 MVP (0원 정적 웹)

2027년 소원을 40자 씨앗에 적어 심고, 매일 물 한 그릇 주며 7단계 나무로 키우는 무료 정적 웹이에요.
서버·로그인·DB·외부 API·광고·결제가 없고, 모든 기록은 사용자 브라우저의 `localStorage`에만 저장돼요.

- **배포 상태**: 아직 배포하지 않았어요(로컬 완성본). GitHub Pages push는 승인 후 진행합니다.
- **예정 URL**: `https://dugi004-star.github.io/wish-tree-2027/` (저장소명이 다르면 아래 "배포 후 URL 치환" 참고)
- **기준 화면**: 모바일 `390×844` 한 손 조작, 데스크톱은 중앙 글래스 카드(440px)

---

## 1. 바로 열어 보기

```bash
cd downloads/wish-tree-2027
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 접속 (모바일 크기 390×844 권장)
```

로컬 HTTP 서버 대신 파일을 직접 열어도 화면은 뜨지만, 링크 복사·PNG 다운로드는 HTTP(GitHub Pages 포함)에서 가장 안정적이에요.

## 2. 파일 구성

| 파일 | 역할 | 크기(참고) |
|---|---|---|
| `index.html` | 정적 셸 · CSP/OG/JSON-LD 메타 · `app.js` 로드 | 약 4 KB |
| `styles.css` | 애플(쿠퍼티노)풍 레이아웃·타이포·트랜지션·카테고리 5색 테마 | 약 16 KB |
| `app.js` | 라우팅·상태(localStorage)·입력 검증·SVG 나무 생성·Canvas 9:16 카드 | 약 55 KB |
| `fonts/NotoSansKR-VF.woff2` | 셀프호스팅 Noto Sans KR 가변 폰트(가중치 100–900, 한글 KS X 1001 + 라틴/기호 2,848자 서브셋) | 약 302 KB |
| `fonts/OFL.txt` | 폰트 라이선스(SIL OFL 1.1) | 약 4.4 KB |
| `og-image.png` | 1200×630 대표 OG 이미지(실제 생성) | 약 289 KB |
| `robots.txt` / `sitemap.xml` | 크롤링·사이트맵 | 소형 |
| `qa/run_qa.py` | 자동 QA(정적 보안 + 모바일·데스크톱 플로우) | — |
| `qa/make_og.py` | `og-image.png` 재생성 스크립트 | — |
| `qa/qa_*.png`, `qa/qa_report.json` | QA 증빙 스크린샷·결과 보고서 | — |

> `qa/` 폴더는 검증 자료라 GitHub Pages 저장소에는 올리지 않아도 돼요(올려도 동작에는 영향 없음).

## 3. 확정 기획 반영 요약

**3단계 흐름**
1. **씨앗 심기** — 소원 입력(최대 40자, `maxlength` + JS 이중 검증, 실시간 `N/40` 카운터) + 카테고리 5종 선택.
2. **0일차 즉시 보상** — 심자마자 **1단계 새싹** 성장 연출, 화면 안에서 **9:16 결과 카드(1080×1920 PNG)** 즉시 미리보기·저장, **공유 링크 복사**, 친구 화면 미리보기 링크.
3. **매일 물 주기(10초, 버튼 1개)** — 하루 1회(`localStorage`, 날짜 키 `YYYY-MM-DD`) 물 한 그릇 → 최대 **7단계** 성장, 단계마다 응원 1줄. 안 준 날도 시들지 않음(벌칙 없음). **7단계 열매 카드**가 2차 공유 시점.

**성장 7단계**: 1 갓 튼 새싹 → 2 두 잎 새싹 → 3 어린 줄기 → 4 가지 → 5 무성한 나무 → 6 꽃봉오리(개화) → 7 만개·열매.

**카테고리 5종 (코드 SVG 벡터 7단계, AI 이미지 없음)**

| 코드 | 이름 | 나무 | 한 줄 문구 | 7단계 이름 |
|---|---|---|---|---|
| `wealth` | 재물 | 황금 열매 나무 | 돈이 열리는 게 아니라, 습관이 열려요 | 황금 열매 |
| `health` | 건강 | 소나무 | 천천히, 오래 푸르게 | 늘푸른 소나무 |
| `pass` | 합격 | 벚꽃 나무 | 피는 날은 정해져 있어요 | 벚꽃 만개 |
| `love` | 연애 | 복숭아꽃 나무 | 봄은 먼저 피는 쪽이 이겨요 | 복숭아꽃 만개 |
| `other` | 기타 | 느티나무 | 이름 없는 소원이 제일 크게 자라요 | 소원 열매 |

**친구 공유·응원 흐름 (정직한 무서버 구조)**
- 공유 링크는 `?c=<카테고리>&m=cheer` 만 담아요. **소원 전문은 URL에 절대 넣지 않아요**(전문은 본인 기기 `localStorage`에만 보관).
- 본인 9:16 PNG 카드는 **기본값이 "카테고리 + 한 줄 문구"만** 담기고, `카드에 내 소원 적기` 토글을 켤 때만 소원 문구가 함께 들어가요.
- 링크를 연 친구 화면: 해당 카테고리 나무(꽃봉오리) → **`물 한 방울 보태기`** → 나무가 만개 → **응원 한마디 3종 택1** → 친구 기기에서 **9:16 응원 카드 PNG** 생성·저장 → 카톡으로 되돌려 보내기 안내 + **`2027 내 소원 씨앗 심기`** 1줄 CTA.
- 서버가 없으므로 "이 물방울은 서버에 저장되지 않아요. 응원 수는 세지 않아요."를 화면에 자연스럽게 안내하고, **가짜 응원 카운트는 어디에도 표시하지 않아요**.
- 운영 UI에는 성장 미리보기 토글·치트가 없어요. QA에서만 `localStorage`의 `waterDates`를 바꿔 7단계를 확인했어요.

**`localStorage` 구조** — 키 `wishTree2027.v1`

```json
{
  "v": 1,
  "category": "wealth",
  "wish": "2027년에는 꼭 이직 성공하기",
  "waterDates": ["2026-12-30"],
  "cardWish": false,
  "createdAt": "2026-12-30"
}
```

- 단계 = `min(7, 1 + waterDates.length)` (물 준 날짜는 중복 제거·정렬). 같은 날 물 주기는 버튼 비활성 + 저장값 중복 차단으로 막아요.
- 브라우저 저장소가 막힌 환경(일부 시크릿 모드)에서도 현재 세션 동안은 정상 동작해요.

## 4. 보안·프라이버시 설계

- **CSP 메타 태그**(`<head>` 최상단): `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; base-uri 'none';`
- **DOM XSS 차단**: 마크업 문자열 주입 계열이나 동적 코드 실행 계열 API를 전혀 쓰지 않아요. 모든 동적 텍스트는 `textContent` / `createTextNode` / `setAttribute`와 `createElementNS`로만 DOM을 만들어요.
- **인라인 스크립트 없음**: 외부 `app.js` 1개 + `application/ld+json` 데이터 블록 1개.
- **입력 검증**:
  - 40자 상한(`maxlength="40"` + JS `Array.from` 코드포인트 검사 이중)
  - URL/도메인 차단 정규식(`http`, `https`, `www.`, `*.com|kr|io|ly|…`)
  - 전화번호·7자리 이상 연속 숫자 차단(개인정보 1차 방어)
  - 한국어 비속어 금칙어 1차 필터(공백·기호 제거 후 부분일치)
- **프라이버시 상시 고지**: 입력창 옆·공유 섹션에 `"서버 저장 없음 · 내 브라우저에만 보관돼요. 이름·연락처·계좌 등 개인정보는 적지 마세요."`
- **외부 요청 0건**: 폰트·이미지·스크립트 모두 셀프호스팅. QA에서 전 세션 네트워크 요청이 로컬 서버 내부인 것을 자동 확인.
- **SEO / Open Graph**: `title`, `description`, `viewport`, `canonical`, `og:title/description/image/url/width/height`, `twitter:card=summary_large_image`, `WebApplication` JSON-LD(FAQ 리치 결과 종료 반영해 FAQPage 미사용), `robots.txt`, `sitemap.xml`, 고정 1200×630 `og-image.png`.
- **수익화 배제**: 광고 코드·결제·사업자·제휴 링크 없음(개인회생 면책 확정 `2027-04-02` 전).

## 5. GitHub Pages 배포 절차 (승인 후)

1. GitHub에 공개 저장소 `wish-tree-2027` 를 만든다.
2. 아래 **운영 파일만** 저장소 루트에 올린다(또는 폴더 전체에서 `qa/` 제외):
   `index.html`, `styles.css`, `app.js`, `fonts/`, `og-image.png`, `robots.txt`, `sitemap.xml`, `README.md`
   - `.nojekyll` 빈 파일을 루트에 추가하면 Jekyll 처리에서 안전하다.
3. 저장소 **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. 1~2분 뒤 `https://dugi004-star.github.io/wish-tree-2027/` 접속 확인.

### 배포 후 URL 치환 (저장소명이 `wish-tree-2027`이 아닐 때만)

예정 URL `https://dugi004-star.github.io/wish-tree-2027/` 이 그대로면 수정할 것이 없다. 이름이 다르면:

- `index.html`: `rel="canonical"`, `og:url`, `og:image`, `twitter:image`, JSON-LD의 `url`·`image`
- `robots.txt`: `Sitemap:` 줄 · `sitemap.xml`: `<loc>`
- `app.js`: `SITE_HOST` 상수(카드 하단에 찍히는 주소, `도메인/경로` 형식)

### 배포 직후 확인 체크리스트

- [ ] `https://dugi004-star.github.io/wish-tree-2027/` 모바일에서 첫 화면 · 폰트(Noto Sans KR) 정상 로드
- [ ] 소원 심기 → 9:16 카드 저장 → 링크 복사 → 친구 화면 응원 카드까지 **1분 안에** 끊김 없이 완료
- [ ] HTTPS 주소에서 `navigator.clipboard` 복사 성공(실패 시 자동 폴백 동작)
- [ ] 카톡 미리보기: 카카오 **OG 캐시 초기화**(`https://developers.kakao.com/tool/clear/og`)에서 배포 URL 1회 초기화 후, 카톡에 링크 붙여 `og-image.png`(1200×630) 확인
- [ ] (선택) Google Search Console에 `sitemap.xml` 제출, 네이버 서치어드바이저 사이트 등록·소유확인
- [ ] `qa/run_qa.py` 재실행으로 회귀 검증 통과 확인

## 6. 자동 QA

```bash
python3 qa/run_qa.py        # 정적 보안 + 모바일 390×844 + 데스크톱 1280×800 (Playwright·Pillow 필요)
python3 qa/make_og.py       # og-image.png 재생성(1200×630)
```

- 스크립트가 프로젝트 폴더를 `127.0.0.1` 임시 HTTP 서버로 띄워 검증하고, 끝나면 브라우저와 서버를 스스로 정리한다.
- 결과는 `qa/qa_report.json`에 저장되며, 실패가 하나라도 있으면 종료 코드 1로 끝난다.
- 증빙 스크린샷(`qa/`):
  - `qa_1_home.png` — 첫 화면(390×844 @2x)
  - `qa_2_my_tree.png` — 내 나무 화면(1단계 새싹 · 물 주기 · 공유 카드/링크 버튼, 전체 페이지)
  - `qa_3_friend_cheer.png` — 친구 응원 화면(`?c=wealth&m=cheer` · 응원 한마디 선택 · 카드 완성)
  - `qa_4_share_card.png` — 실제 다운로드된 9:16 결과 카드 PNG(1080×1920, 소원 문구 포함 옵션)
  - `qa_4b_share_card_category_only.png` — 기본 프라이버시 모드(소원 미포함) 9:16 카드
  - `qa_5_stage7_tree.png` — 7단계 황금 열매 화면(전체 페이지)
  - `qa_6_cheer_card.png` — 실제 다운로드된 9:16 응원 카드 PNG(1080×1920)
  - `qa_7_desktop.png` — 데스크톱 1280×800 중앙 카드 레이아웃
  - `og-image.png`(루트) — 1200×630 대표 이미지

## 7. 남은 한계·2단계 후보

- 알림 없음(서버 없음): "내일 또 한 그릇" 안내를 화면 문구로 대신함
- 실제 친구 응원 누적·익명 소원 숲은 백엔드가 필요해 1차 반응을 본 뒤 검토
- `localStorage`는 기기·브라우저별로 분리되며, 시크릿 모드 종료나 사이트 데이터 삭제 시 사라짐
- 소원 원문은 공유 카드(토글 ON) · 공유 링크(미포함) 중 선택 가능 — 기본은 미포함

## 8. 폰트 라이선스

`fonts/NotoSansKR-VF.woff2` 는 **Noto Sans KR**(SIL Open Font License 1.1, `fonts/OFL.txt`) 가변 폰트를 한글 KS X 1001 음절 + 라틴/기호 2,848자로 서브셋한 파일이에요. 상업적 사용·재배포 가능하며, 폰트 단독 판매만 금지돼 있어요.
