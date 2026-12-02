// 행사별 설정 — 다음 행사에 재사용할 때는 이 파일만 바꾸면 된다.
// 페이지(브라우저)와 API(서버)가 같은 파일을 읽는다.
// id 를 바꾸면 응답이 새 폴더에 따로 쌓인다(이전 행사 응답은 그대로 보존).

export default {
  // 2027년 사업설명회(연말). 프리데모데이 사이트를 복사해 새로 시작. id 를 새로 둬 응답을 분리.
  id: 'briefing-2027',

  brand: 'K-TECH PIONEERS',
  title: '2027 사업설명회',
  titleKo: '사업설명회',
  tagline: '한 해의 끝에서, 다음 한 해의 이야기를 함께 여는 저녁',

  invitation: [
    '한 해의 끝에서, 다음 한 해의 길을 가장 먼저 나누려 합니다.',
    '<b>K-테크 파이오니어즈</b>가 2027년에 걸어갈 방향을 전하는 자리에',
    '귀하를 정중히 초대합니다.',
  ],

  about: [
    'K-테크 파이오니어즈는 <b>과학기술정보통신부와 정보통신산업진흥원(NIPA)</b>이 추진하는 글로벌 기술사업화 프로그램으로, 해외에서 활동하는 우수 한국인 기술 인재·창업팀과 국내 산업계를 연결합니다.',
    '이번 사업설명회에서는 <b>2027년 K-테크 파이오니어즈가 걸어갈 방향</b>을 나누고, 한 해를 함께한 분들과 다음 해의 협력을 준비하는 자리를 마련합니다.',
  ],

  // 화면 표시용. 비워두면 "추후 안내".
  date: '2026.12.23',
  dateDay: 'WED',
  dateKo: '2026년 12월 23일(수)',
  time: '14:00 – 17:00',
  venue: '서울신라호텔 오키드룸',
  venueKo: '',
  address: '',
  deadline: '', // 예: '2026년 12월 19일(금)'. 비워두면 "추후 안내".

  // 프로그램 타임라인. [{ time, en, ko, note }] — 비워두면 섹션은 제목만 보인다.
  programDate: '2026년 12월 23일(수) 14:00 – 17:00',
  program: [
    { time: '1부', en: 'Networking', ko: '참석자 네트워킹', note: '참석자 소개와 아이스브레이킹, 로테이션 네트워킹으로 가볍게 인사를 나눕니다.' },
    { time: '2부', en: 'Business Briefing', ko: '2027년도 사업설명회', note: '사업 소개와 주요 성과, 2027년 추진 방향과 수요기업 참여 안내를 전합니다.' },
  ],
  programNote: '※ 자세한 사업 내용은 공식 홈페이지에서 확인하실 수 있습니다. 프로그램은 운영 상황에 따라 일부 변경될 수 있습니다.',

  // 희망 세션 선택지. 비워두면 질문이 숨겨진다.
  sessions: [],

  // 선정팀 — 사업설명회에서는 쓰지 않는다(비우면 Pioneers 섹션이 사라진다).
  teams: [],
  teamsHint: '',
  teamsLink: null,
  askTeams: false,

  privacy: {
    org: '(주)멋쟁이사자처럼',
    items: '소속, 성명, 직책, 연락처(이메일/휴대전화)',
    purpose: '행사 참가자 확인 및 안내',
    retention: '행사 종료 및 관련 운영 업무 완료 후 파기',
  },

  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/showcase/k-tech-pioneers/' },
    { label: 'Instagram', href: 'https://www.instagram.com/ktechpioneers/' },
    { label: 'Homepage', href: 'https://ktechpioneers.com/' },
  ],

  // true 로 바꾸면 신청이 마감되고 폼 대신 마감 안내가 보인다.
  closed: false,
};
