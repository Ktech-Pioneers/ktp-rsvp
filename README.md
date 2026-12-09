<div align="center">

<img src="./docs/readme/demoday.jpg" width="100%" alt="K-TECH PIONEERS DEMO DAY RSVP 첫 화면, 서울로 이어지는 비행 궤적이 그려진 지구본" />

<br/>

# KTP RSVP

K-TECH PIONEERS 행사 참석 신청 사이트

[**DEMO DAY**](https://ktp-demoday-rsvp.vercel.app) &nbsp;·&nbsp; [**PRE-DEMO DAY**](https://ktp-rsvp.vercel.app) &nbsp;·&nbsp; [**2027 사업설명회**](https://ktp-briefing-rsvp.vercel.app)

</div>

<br/>
<br/>

<div align="center">

<sub>ABOUT</sub>

## 구글폼 대신,<br/>행사 초대장 그대로

행사 소개를 읽고 그 자리에서 바로 참석을 신청하는 사이트예요.<br/>
행사마다 키 비주얼에 맞춰 화면을 새로 꾸몄어요.

신청은 운영진 관리자 화면과 구글 시트에 함께 쌓여서,<br/>
참석자 명단을 따로 옮겨 적지 않아도 돼요.

</div>

<br/>
<br/>

<div align="center">

<sub>EVENTS</sub>

## 지금까지 연 행사

<br/>

### DEMO DAY

2026.12.10 (목) &nbsp;그랜드머큐어 임페리얼팰리스 서울 강남

<sub>맨 위 화면이 DEMO DAY 사이트예요.</sub>

해외 팀이 서울로 모이는 모습을 지구본과 비행 궤적으로 그렸어요.<br/>
결선 진출 10팀 카드와 참가자 경품도 함께 소개해요.

<br/>
<br/>

### PRE-DEMO DAY

2026.11.23 (월) &nbsp;COEX Startup Branch

<img src="./docs/readme/pre-demoday.jpg" width="88%" alt="PRE-DEMO DAY RSVP 첫 화면, 선으로 그린 구" />

이 사이트의 첫 버전이에요.<br/>
선정팀 20팀을 노션 페이지 그대로 카드로 보여 줬어요.

<br/>
<br/>

### 2027 사업설명회

2026.12.23 (수) &nbsp;서울신라호텔

<img src="./docs/readme/briefing-2027.jpg" width="88%" alt="2027 사업설명회 RSVP 첫 화면, 연말 전구와 보케" />

한 해를 마무리하는 자리라서<br/>
연말 전구와 보케로 레드, 골드 분위기를 냈어요.

</div>

<br/>
<br/>

<div align="center">

<sub>FEATURES</sub>

## 신청부터 명단까지<br/>한곳에서

<br/>

**참석 신청**<br/>
소속, 성함, 직책, 연락처를 적고 개인정보 수집에 동의하면 끝나요.<br/>
신청한 뒤에는 행사 정보가 담긴 입장권 화면이 나와요.

<br/>

**운영진 관리자 화면**<br/>
`/admin`에서 신청 목록을 보고 수정하거나 삭제해요.<br/>
명단은 엑셀 파일로 바로 내려받아요.

<br/>

**구글 시트 복사**<br/>
신청이 들어오거나 바뀔 때마다<br/>
행사별 구글 시트 탭에 같은 내용이 복사돼요.

</div>

<br/>
<br/>

<div align="center">

<sub>FOR DEVELOPERS</sub>

## 고치고 배포하기

</div>

<br/>

**폴더 구성**

| 폴더 | 행사 | 운영 주소 |
|:---|:---|:---|
| [`demoday/`](demoday) | DEMO DAY | [ktp-demoday-rsvp.vercel.app](https://ktp-demoday-rsvp.vercel.app) |
| [`demoday-ecosystem/`](demoday-ecosystem) | DEMO DAY 창업생태계 담당자용 | [ktp-demoday-rsvp-ecosystem.vercel.app](https://ktp-demoday-rsvp-ecosystem.vercel.app) |
| [`pre-demoday/`](pre-demoday) | PRE-DEMO DAY | [ktp-rsvp.vercel.app](https://ktp-rsvp.vercel.app) |
| [`briefing-2027/`](briefing-2027) | 2027 사업설명회 | [ktp-briefing-rsvp.vercel.app](https://ktp-briefing-rsvp.vercel.app) |

`demoday-ecosystem/`은 화면이 `demoday/`와 같고, 응답과 시트만 따로 쌓여요.

**행사 폴더 안**

| 경로 | 하는 일 |
|:---|:---|
| `public/event.config.js` | 행사별 설정. 제목, 일정, 장소, 타임테이블, 선정팀, 질문 항목을 여기서만 바꿔요. `id`를 바꾸면 응답이 따로 쌓여요 |
| `public/` | 페이지(`index.html`, `app.js`, `styles.css`), 선정팀 카드와 상세(`finalists.js`), 관리자 화면(`admin/`) |
| `api/` | 신청 저장(`rsvp.js`), 관리자 조회와 수정, 삭제, 엑셀(`responses.js`). 응답 원본은 Vercel Blob(private)에 저장해요 |
| `sheet/Code.gs` | 응답을 구글 시트로 복사하는 Apps Script |
| `tools/notion/` | 노션 「선정팀」 페이지를 카드 데이터로 만드는 스크립트 |
| `tools/globe/` | DEMO DAY 지구본의 대륙, 국경 데이터 생성 (Natural Earth, public domain) |

**환경 변수 (Vercel)**

| 이름 | 용도 |
|:---|:---|
| `BLOB_READ_WRITE_TOKEN` | Blob 스토어를 연결하면 자동으로 생겨요 |
| `ADMIN_PASSWORD` | `/admin` 비밀번호 |
| `SHEET_WEBHOOK_URL`, `SHEET_SECRET`, `SHEET_URL` | 구글 시트 연동. 없으면 시트 복사만 건너뛰어요 |
| `SHEET_TAB_PREFIX` | 테스트 사이트용 시트 탭 앞글자 (예: `TEST_`) |

**배포**

KTP Vercel 계정(`ktp-dashboard`)에 행사마다 프로젝트를 따로 두고, Root Directory를 그 행사 폴더로 지정했어요. 그래서 한 행사를 고쳐도 다른 행사 사이트는 바뀌지 않아요. 다만 저장소 하나에 프로젝트 여러 개가 연결돼 있어서 커밋 한 번에 미리보기 배포가 여러 개 돌아요. PR에서 각 프로젝트 결과를 확인해 주세요.

**로컬 실행**

```bash
cd demoday   # 또는 pre-demoday, briefing-2027
npm install
vercel dev
```

<br/>
<br/>

<div align="center">

<sub>K-TECH PIONEERS 행사 운영을 위해 만든 저장소예요.</sub>

</div>
