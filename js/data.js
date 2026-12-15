/* =========================================================
   차오모바일 사이트 데이터 — 이 파일만 고치면 사이트 전체에 반영됩니다.
   ※ TODO 표시는 실제 값으로 바꿔야 하는 항목입니다.
   ========================================================= */

window.CIAO = {
  brand: "차오모바일",
  phone: "010-5864-2676",
  tabletNo: "2876909",                    // 앤텔레콤 멤버십 앱 '태블릿 소유자 회원번호'
  kakao: "https://pf.kakao.com/_DxlxoxeX/chat",
  openUrl: "https://www.n-telecom.co.kr/01037313919/view/open/selfopen_explain.aspx",
  officialInfo: "https://info.n-telecom.co.kr",
  msafer: "https://www.msafer.or.kr",
  hours: "매일 08:00 ~ 21:50 상담",
  biz: {                                   // 사업자 정보: 정해지면 값을 넣으세요. 빈 칸은 푸터에 나오지 않습니다.
    name: "차오모바일",
    ceo: "",
    regNo: "",
    address: "",
    email: ""
  }
};

/* 요금제 — 앤텔레콤 선불 요금(부가세 포함). 2026-12-03 nmvno.co.kr/plans.html 기준으로 옮김
   (원 출처: 앤텔레콤 공식 홈페이지, 2026-10-28 확인값). 금액이 바뀌면 여기만 고치세요.
   LTE 선불표준·알뜰표준(4,950원)은 개통 화면에 나오지 않아 넣지 않음.
   group: 일반 / 약정(12개월) / 패드(데이터 전용)
   gb: 필터용 기본 데이터량(GB). 매일 제공형은 넉넉하게 큰 값으로 둠.
   "기본제공" 음성 = 국내 음성 무제한(괄호 안은 영상·부가통화 제공량) */
window.PLANS = [
  // ---------- KT망 일반 ----------
  { net: "KT", group: "일반", name: "선불 LTE기본1",            price: 12100,  data: "300MB",                     gb: 0.3,  voice: "50분",  sms: "30건" },
  { net: "KT", group: "일반", name: "선불 LTE기본2",            price: 15400,  data: "500MB",                     gb: 0.5,  voice: "50분",  sms: "30건" },
  { net: "KT", group: "일반", name: "선불 LTE실속데이터1",       price: 21890,  data: "1GB",                       gb: 1,    voice: "50분",  sms: "30건" },
  { net: "KT", group: "일반", name: "LTE 24",                  price: 26400,  data: "750MB",                     gb: 0.75, voice: "160분", sms: "200건" },
  { net: "KT", group: "일반", name: "LTE 망내 25",              price: 27500,  data: "750MB",                     gb: 0.75, voice: "망내 무제한 / 망외 130분", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 28",                  price: 30800,  data: "1.5GB",                     gb: 1.5,  voice: "200분", sms: "200건" },
  { net: "KT", group: "일반", name: "선불 300MB 라이트",         price: 33000,  data: "300MB + 최대 1Mbps",          gb: 0.3,  voice: "기본제공 (영상·부가 30분)", sms: "기본제공" },
  { net: "KT", group: "일반", name: "선불선택348",              price: 34860,  data: "300MB",                     gb: 0.3,  voice: "기본제공 (영상·부가 30분)", sms: "기본제공" },
  { net: "KT", group: "일반", name: "선불실속1(QoS)",           price: 35000,  data: "750MB + 최대 400Kbps",        gb: 0.75, voice: "160분", sms: "200건" },
  { net: "KT", group: "일반", name: "LTE 선불 베이직",           price: 36000,  data: "1.4GB",                     gb: 1.4,  voice: "기본제공 (영상·부가 50분)", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 망내 33",              price: 36300,  data: "1.5GB",                     gb: 1.5,  voice: "망내 무제한 / 망외 185분", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 선불실속2(QoS)",        price: 39000,  data: "1.5GB + 최대 400Kbps",        gb: 1.5,  voice: "200분", sms: "200건" },
  { net: "KT", group: "일반", name: "LTE 선불 396",             price: 39600,  data: "300MB + 최대 3Mbps",          gb: 0.3,  voice: "기본제공 (영상·부가 30분)", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 선불 396 10.3GB",      price: 39600,  data: "10.3GB + 최대 3Mbps",         gb: 10.3, voice: "기본제공 (영상·부가 30분)", sms: "기본제공", badge: "BEST" },
  { net: "KT", group: "일반", name: "LTE 망내 40",              price: 44000,  data: "2.5GB",                     gb: 2.5,  voice: "망내 무제한 / 망외 250분", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 선불데이터10G",         price: 45000,  data: "10GB",                      gb: 10,   voice: "100분", sms: "100건" },
  { net: "KT", group: "일반", name: "LTE 웹",                  price: 45100,  data: "2.5GB + 최대 400Kbps",        gb: 2.5,  voice: "기본제공 (영상·부가 150분)", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 선불 459 20.3GB",      price: 45900,  data: "20.3GB + 최대 3Mbps",         gb: 20.3, voice: "기본제공 (영상·부가 30분)", sms: "기본제공", badge: "인기" },
  { net: "KT", group: "일반", name: "LTE 42",                  price: 46200,  data: "6GB",                       gb: 6,    voice: "350분", sms: "350건" },
  { net: "KT", group: "일반", name: "LTE 선불데이터 15G",        price: 49500,  data: "15GB + 최대 3Mbps",           gb: 15,   voice: "100분", sms: "100건" },
  { net: "KT", group: "일반", name: "LTE 톡",                  price: 55000,  data: "3GB + 최대 1Mbps",            gb: 3,    voice: "기본제공 (영상·부가 300분)", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 선불 망내무한 300분 10GB", price: 60000, data: "10GB",                      gb: 10,   voice: "망내 무제한 / 망외 300분", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 선불선택 663",          price: 66330,  data: "6GB",                       gb: 6,    voice: "기본제공 (영상·부가 30분)", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 음성문자 안심5GB",       price: 69300,  data: "5GB",                       gb: 5,    voice: "기본제공 (영상·부가 200분)", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 선불선택 770",          price: 77000,  data: "11GB + 매일 2GB + 최대 3Mbps", gb: 60,   voice: "기본제공 (영상·부가 200분)", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 비디오",               price: 85900,  data: "100GB + 최대 5Mbps",          gb: 100,  voice: "기본제공 (영상·부가 300분)", sms: "기본제공" },
  { net: "KT", group: "일반", name: "LTE 음성문자 데이터안심",     price: 130900, data: "25GB + 매일 2GB + 최대 3Mbps", gb: 85,   voice: "기본제공 (영상·부가 200분)", sms: "기본제공" },
  // ---------- KT망 12개월 약정 (1년치 일시결제, 금액은 월 환산) ----------
  { net: "KT", group: "약정", name: "LTE 299 약정(12개월)",       price: 29900,  data: "10.3GB + 최대 3Mbps",         gb: 10.3, voice: "기본제공 (영상·부가 30분)", sms: "기본제공", note: "1년 358,800원 일시결제" },
  { net: "KT", group: "약정", name: "LTE 399 20GB 약정(12개월)",  price: 39900,  data: "20.3GB + 최대 3Mbps",         gb: 20.3, voice: "기본제공 (영상·부가 30분)", sms: "기본제공", note: "1년 478,800원 일시결제" },
  { net: "KT", group: "약정", name: "LTE 494 약정(12개월)",       price: 49400,  data: "11GB + 매일 2GB + 최대 3Mbps", gb: 60,   voice: "부가통화 200분", sms: "기본제공", note: "1년 592,800원 일시결제" },
  { net: "KT", group: "약정", name: "LTE 데이터 15GB 약정(12개월)", price: 49500, data: "15GB + 최대 3Mbps",           gb: 15,   voice: "100분", sms: "100건", note: "1년 594,000원 일시결제" },
  { net: "KT", group: "약정", name: "LTE 770 약정(12개월)",       price: 77000,  data: "11GB + 매일 2GB + 최대 3Mbps", gb: 60,   voice: "기본제공 (영상·부가 200분)", sms: "기본제공", note: "1년 924,000원 일시결제" },
  { net: "KT", group: "약정", name: "LTE 비디오 약정(12개월)",     price: 85900,  data: "100GB + 최대 5Mbps",          gb: 100,  voice: "기본제공 (영상·부가 300분)", sms: "기본제공", note: "1년 1,030,800원 일시결제" },
  // ---------- KT망 데이터 전용 (태블릿·패드) ----------
  { net: "KT", group: "패드", name: "선불패드 1.6GB",            price: 19800,  data: "1.6GB",                     gb: 1.6,  voice: "미제공", sms: "미제공" },
  { net: "KT", group: "패드", name: "선불패드 3.2GB",            price: 24750,  data: "3.2GB",                     gb: 3.2,  voice: "미제공", sms: "미제공" },
  { net: "KT", group: "패드", name: "선불패드 6.4GB",            price: 33000,  data: "6.4GB + 최대 1Mbps",          gb: 6.4,  voice: "미제공", sms: "미제공" },
  // ---------- LG U+망 일반 ----------
  { net: "LG", group: "일반", name: "L망 선불 기본1",            price: 12100,  data: "300MB",                     gb: 0.3,  voice: "50분",  sms: "30건" },
  { net: "LG", group: "일반", name: "L망 선불 데이터 2.5GB",      price: 17000,  data: "2.5GB",                     gb: 2.5,  voice: "100분", sms: "50건" },
  { net: "LG", group: "일반", name: "L망 선불 300분",            price: 20800,  data: "300MB + 최대 400Kbps",        gb: 0.3,  voice: "300분", sms: "300건" },
  { net: "LG", group: "일반", name: "L망 선불 300M 라이트",        price: 33000,  data: "300MB + 최대 1Mbps",          gb: 0.3,  voice: "기본제공 (영상·부가 50분)", sms: "기본제공" },
  { net: "LG", group: "일반", name: "L망 선불 396 10.3GB",       price: 39600,  data: "10.3GB + 최대 3Mbps",         gb: 10.3, voice: "기본제공 (영상·부가 50분)", sms: "기본제공", badge: "BEST" },
  { net: "LG", group: "일반", name: "L망 5G 선불 20GB+",         price: 46400,  data: "20GB + 최대 3Mbps",           gb: 20,   voice: "기본제공 (영상·부가 50분)", sms: "기본제공", badge: "5G" },
  { net: "LG", group: "일반", name: "L망 선불 396(국제)",         price: 48400,  data: "300MB + 최대 3Mbps",          gb: 0.3,  voice: "기본제공 (영상·부가 50분)", sms: "기본제공", badge: "국제전화", note: "국제전화 매일 20분" },
  { net: "LG", group: "일반", name: "L망 선불 데이터15GB",        price: 49500,  data: "15GB + 최대 3Mbps",           gb: 15,   voice: "100분", sms: "100건" },
  { net: "LG", group: "일반", name: "L망 선불 770",              price: 77000,  data: "11GB + 매일 2GB + 최대 3Mbps", gb: 60,   voice: "기본제공 (영상·부가 300분)", sms: "기본제공" },
  { net: "LG", group: "일반", name: "L망 선불 770(국제)",         price: 85800,  data: "11GB + 매일 2GB + 최대 3Mbps", gb: 60,   voice: "기본제공 (영상·부가 300분)", sms: "기본제공", badge: "국제전화", note: "국제전화 매일 20분" },
  { net: "LG", group: "일반", name: "L망 선불 매일5GB",           price: 85900,  data: "매일 5GB + 최대 5Mbps",        gb: 150,  voice: "기본제공 (영상·부가 300분)", sms: "기본제공" }
];

/* 용도 분류 — 요금제 찾기·요금제 페이지 필터가 함께 씁니다 */
window.PLAN_TYPES = {
  auth:  { label: "인증·문자용", test: (p) => p.price <= 15400 },
  call:  { label: "통화 위주",   test: (p) => /기본제공|망내 무제한/.test(p.voice) && p.gb < 10 && p.group !== "패드" },
  data:  { label: "데이터 많이", test: (p) => p.gb >= 10 },
  "5g":  { label: "5G 단말",    test: (p) => /\b5G\b/.test(p.name) },
  intl:  { label: "국제전화",    test: (p) => p.badge === "국제전화" },
  pad:   { label: "태블릿·패드", test: (p) => p.group === "패드" },
  yearly:{ label: "12개월 약정", test: (p) => p.group === "약정" }
};

window.USIM = { store: 8800, branch: 10000, esim: null };   // eSIM 발급비: 미정 (정해지면 숫자로)
