export const site = {
  name: "호성",
  fullName: "이호성",
  role: "AI Product Builder",
  email: "hosung3849@naver.com",
  location: "Seoul, KR",
  socials: [
    { id: "github", label: "GitHub", href: "https://github.com/yummyDay22" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/ho_se0ng/" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
    { id: "youtube", label: "YouTube", href: "https://www.youtube.com/" },
    { id: "readcv", label: "Read.cv", href: "https://read.cv/" },
  ],
  cv: "/resume-hoseong.pdf",
};

export type Img = { src: string; alt: string; w: number; h: number; pos?: string };
export type Media =
  | { type: "video"; src: string; poster?: string; landscape?: boolean; aspect?: string }
  | { type: "image"; frame?: "win" | "phone" | "none"; img: Img }
  | { type: "gallery"; images: Img[]; size?: "lg" };

/* wide: 그림·그래프처럼 가로로 넓게 봐야 하는 이미지를 한 줄 전체로 */
export type Section = { title: string; blurb: string; body?: string[]; bullets?: string[]; media?: Media; wide?: boolean };

/* 프로젝트 하나를 여러 장으로 나눠 읽게 할 때 (/work/[slug]/[chapter]) */
export type Chapter = {
  slug: string;
  no: string;
  title: string;
  headline: string;
  summary: string;
  cover: Media;
  stats?: { v: string; k: string }[];
  body: string[];
  sections: Section[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  tags: string[];
  card: "hhi" | "jeonse" | "stockchat" | "ax" | "surinet" | "combi" | "feeder";
  role: string;
  timeline: string;
  intro: string;
  stats: { v: string; k: string }[];
  story: string[];
  services: string[];
  tools: string[];
  links?: { label: string; href: string }[];
  hero: Media;
  sections: Section[];
  chapters?: Chapter[];
};

const slides: Img[] = Array.from({ length: 11 }, (_, i) => ({
  src: `/media/slides/jeonse-${String(i + 1).padStart(2, "0")}.jpg`,
  alt: `발표 슬라이드 ${i + 1}/11`,
  w: 1152,
  h: 648,
}));

export const projects: Project[] = [
  {
    slug: "surinet",
    title: "수리넷 — AI 수리논술 첨삭 플랫폼",
    tagline: "손으로 쓴 수리논술 답안을 사진 한 장으로 받아 대학별 채점기준으로 첨삭하는 1인 창업. 첨삭 AI부터 마케팅·영업·앱 출시까지",
    tags: ["창업", "에듀테크", "풀스택"],
    card: "surinet",
    role: "1인 창업 · 기획 · 개발 · 디자인 · 마케팅 · 영업 · 법률",
    timeline: "2026.03 – 현재 · 베타 1기 5월 · 앱 출시 10월 · surinet.net 운영 중",
    intro:
      "수리논술은 대다수에게 정시의 '예비 카드'라 큰 돈을 쓰기 어렵고, 전문 학원은 수도권에 몰려 있으며, 1대1 첨삭은 비싸고 느립니다. ChatGPT에 물어봐도 대학별 채점기준은 모릅니다. 그래서 지원은 했는데 아무 대비 없이 시험장에 들어가는 학생이 다수입니다. 손으로 푼 답안을 사진 한 장으로 받아, 그 대학 입학처 기준으로 소문항마다 점수·감점 사유·고친 풀이를 돌려주는 서비스로 이 빈칸을 노렸습니다.",
    stats: [
      { v: "25개 대학", k: "기출 243회분 · 대학별 채점기준" },
      { v: "131명", k: "가입 (내부 계정 제외)" },
      { v: "1,758개", k: "첨삭 컨셉 지식베이스" },
      { v: "웹·iOS·Android", k: "2026.10 앱 출시" },
    ],
    story: [
      "한 번에 대박을 노리기보다 반복 가능한 사이클을 갖추는 데 집중했습니다. 기회 감지 → 현장 시장 조사 → AI로 풀 지점 설계 → MVP → 작게 시행 → 가설이 맞으면 확대. 기존 옵션은 정밀도와 단가 중 하나를 포기합니다. '정밀하면서 싼' 사분면이 비어 있었고, 월 12,900원부터 시작하는 구독으로 그 빈칸을 채웠습니다.",
      "핵심은 첨삭 AI를 한 번의 LLM 호출로 끝내지 않은 것입니다. 손글씨 OCR → 소문항별 자르기 → 컨셉 분류 → 소문항마다 채점 → 후처리 → 수식 검사의 7단계로 쪼개고, LLM은 읽고 판단하는 곳에만, 배점·합계·누락·환불은 결정적 코드에 맡겼습니다. 정석 풀이와 채점기준은 AI가 새로 쓰지 않고 입학처 해설지 원문을 씁니다.",
      "제품만큼 파는 일에 시간을 썼습니다. 실제 첨삭 결과로 만든 인스타 카드뉴스·포스터·리플렛으로 B2C를, 선생님·관리형 독서실 현장 영업과 프랜차이즈 본사 제안서로 B2B를, 딥클래스 모의고사 145회 입점으로 콘텐츠 판매 채널을 열었습니다. 10월에는 iOS·Android 앱을 출시해 인앱결제와 심사, OTA 업데이트까지 혼자 운영하고 있습니다. 아래 네 개의 장으로 나눠 정리했습니다.",
    ],
    services: ["첨삭 AI 파이프라인", "기출 데이터 구축", "풀스택 개발", "모바일 앱 출시", "구독 결제", "브랜드·콘텐츠 디자인", "퍼포먼스 마케팅", "B2B 영업", "콘텐츠 제휴", "법률·컴플라이언스"],
    tools: ["python 3.11", "fastapi", "sqlmodel", "postgresql", "supabase", "openai responses api", "next.js 14", "tailwind", "expo", "react native", "eas update", "storekit 2", "toss payments", "railway", "vercel"],
    links: [
      { label: "surinet.net", href: "https://www.surinet.net" },
      { label: "App Store", href: "https://apps.apple.com/kr/app/id6822182661" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=net.surinet.app" },
    ],
    hero: { type: "image", frame: "win", img: { src: "/media/surinet/web-landing.jpg", alt: "수리넷 홈페이지", w: 1600, h: 1000 } },
    sections: [
      {
        title: "문제 — 비싸고, 느리고, 기준이 없다",
        blurb: "2027학년도 논술 지원 61만 건(진학사·세계일보). 그런데 과외는 월 28만~60만 원이고, 결과는 다음 수업에야 오고, ChatGPT는 대학별 채점기준을 모릅니다.",
        bullets: [
          "학원·과외: 정밀하지만 비싸고 수도권에 몰려 있음",
          "인강·해설지: 싸지만 내 답안의 어디가 틀렸는지는 알려 주지 않음",
          "범용 AI: 빠르지만 입학처 배점과 감점 기준을 모름 — 같은 답에 점수가 흔들림",
        ],
        media: { type: "image", frame: "win", img: { src: "/media/surinet/pitch-market.jpg", alt: "수리논술 입시 시장의 병목 — 비싸다, 느리다, 기준이 없다", w: 1600, h: 900 } },
      },
      {
        title: "해법 — 사진 한 장이면, 입학처 기준 첨삭이 바로",
        blurb: "답안 사진을 올리면 손글씨와 수식을 읽고, 대학별 기준으로 소문항마다 채점합니다. 결과는 웹과 앱에서 같은 모양으로 봅니다.",
        bullets: [
          "소문항별 점수 · 감점 사유 · 학생 말투 그대로 고친 풀이",
          "실제 시험처럼: 문제지와 시계 → 응시 시작 → 시험 종료 → 답안 제출",
          "대학 지원 통계 · 경쟁자 분포 · 딥파이널 모의고사까지 한 곳에서",
        ],
        media: { type: "image", frame: "win", img: { src: "/media/surinet/pitch-solution.jpg", alt: "사진 한 장이면 입학처 기준 첨삭이 바로", w: 1600, h: 900 } },
      },
    ],
    chapters: [
      {
        slug: "grading-ai",
        no: "01",
        title: "첨삭 AI 호출 프로세스",
        headline: "LLM 한 번이 아니라, 7단계로 쪼갠 첨삭 엔진",
        summary: "손글씨 OCR부터 소문항 채점·후처리까지. LLM은 판단만 하고, 점수는 코드가 확정하는 독자 파이프라인.",
        cover: { type: "image", frame: "win", img: { src: "/media/surinet/ipad-4-result.jpg", alt: "학생 풀이와 AI 첨삭을 나란히 보는 화면", w: 1600, h: 1200 } },
        stats: [
          { v: "7단계", k: "OCR → 자르기 → 분류 → 채점 → 후처리" },
          { v: "소문항당 1회", k: "채점 호출 · 문항끼리 섞이지 않게" },
          { v: "243회분", k: "25개 대학 기출 직접 구조화" },
          { v: "1,758개", k: "컨셉 지식베이스" },
        ],
        body: [
          "처음엔 답안 사진과 문제를 한 번에 넣고 채점을 맡겼습니다. 점수가 매번 흔들렸고, 문항이 빠지거나 없는 감점이 생겼습니다. 원인은 모델이 아니라 구조였습니다. 호출 하나가 읽기·자르기·판정·계산을 다 떠안으면 어느 단계에서 틀렸는지 알 수도, 고칠 수도 없습니다.",
          "그래서 첨삭을 7단계로 쪼갰습니다. LLM은 읽고 판단하는 곳에만 쓰고, 배점·합계·누락 처리·환불처럼 틀리면 안 되는 일은 전부 결정적 코드가 합니다. 모든 호출은 OpenAI Responses API 하나의 함수로 모으고, 429·5xx만 재시도하며 조용한 대체(fallback)는 두지 않았습니다. 단계마다 입력과 출력이 남으니 사고가 나면 그 단계만 고칩니다.",
        ],
        sections: [
          {
            title: "전체 구조 — 7단계, LLM 4번 · 코드 3번",
            blurb: "파랑은 LLM 호출, 회색은 결정적 코드입니다. 모델이 틀려도 점수·배점·환불은 코드가 다시 맞춥니다.",
            wide: true,
            media: { type: "image", frame: "win", img: { src: "/media/surinet/diagram-pipeline.jpg", alt: "첨삭 파이프라인 7단계 — 업로드, OCR, 소문항 자르기, 컨셉 분류, 소문항별 채점, 후처리, 수식 검사", w: 2400, h: 1350 } },
          },
          {
            title: "읽기 — OCR은 '고치지 않게' 만드는 게 핵심",
            blurb: "학생 답안은 누워 있고, 흐리고, 틀린 식이 섞여 있습니다. 틀린 식을 맞게 읽어 버리면 첨삭이 성립하지 않습니다.",
            bullets: [
              "누운 사진은 모델에 맡기지 않고 코드가 먼저 세운 뒤, 확대 조각으로 나눠 읽게 함 (페이지당 최대 4회 호출)",
              "'자동 보정' 지시가 학생의 틀린 식을 맞는 식으로 바꿔 놓던 문제 → 틀린 글씨도 그대로 옮기게 프롬프트를 바꿈",
              "잘라 온 소문항 답이 원문에 실제로 있는지 14자 조각 60% 일치로 검증 — 모델이 답을 지어내면 버림",
            ],
            media: { type: "image", frame: "phone", img: { src: "/media/surinet/app-4-result.jpg", alt: "앱 첨삭 결과 — 감점된 줄에 밑줄 표시", w: 900, h: 1957 } },
          },
          {
            title: "판단 — 컨셉 분류와 소문항별 채점",
            blurb: "'이 학생은 어떤 접근으로 풀었나'를 먼저 정하고, 그 접근의 정석 풀이와 감점 기준으로 채점합니다.",
            bullets: [
              "라벨 정규화(1-1, (1-1), 1‑1 …) → 후보 검색 → 공식 컨셉 우선 정렬 → LLM 분류(신뢰도 필수)",
              "정석 풀이는 AI가 새로 쓰지 않고 입학처 해설지 원문에서 발췌, 공식 채점기준 원문을 최우선 기준으로",
              "소문항마다 채점 호출을 따로: 감점표(계산 −1~2, 논리 누락 −2~3, 공식 오류 −3~5), 표기만 다르면 최대 −1, 앞의 오답을 이어받은 올바른 전개는 다시 감점하지 않음",
              "고친 풀이는 학생 답안지 말투와 풀이 골격을 유지하고, 고교 교육과정 밖 개념은 금지",
            ],
            media: { type: "image", frame: "win", img: { src: "/media/surinet/ai-deduction.jpg", alt: "AI 첨삭 — 컨셉과 감점 사유", w: 1096, h: 731 } },
          },
          {
            title: "계산 — 점수는 코드가 확정한다",
            blurb: "모델이 준 숫자를 그대로 믿지 않습니다. 배점, 합계, 누락, 환불은 규칙으로만 처리합니다.",
            bullets: [
              "배점 우선순위: 입학처 공식 배점 → 문제지 [N점] → 대문항 균등 → 전체 균등, 합계 100으로 정규화",
              "모델이 빠뜨린 문항은 '미작성' 0점으로 채우고, 범위 밖 제출(3문항 이상 중 80%가 0점)은 첨삭권 자동 환불",
              "OCR 이상·문항 보류·미작성 50% 이상이면 '검토 필요'로 표시해 사람이 확인",
              "실패하면 첨삭권 환불, 재배포로 끊긴 첨삭은 5분마다 이어서 처리",
            ],
            media: { type: "image", frame: "win", img: { src: "/media/surinet/ipad-5-feedback.jpg", alt: "감점 사유와 수정된 풀이 화면", w: 1600, h: 1200 } },
          },
          {
            title: "운영 — 사고마다 구조로 막았다",
            blurb: "실사용자 첨삭에서 생긴 문제를 원인까지 내려가 고쳤고, 같은 사고가 다시 나지 않게 검사와 절차로 남겼습니다.",
            bullets: [
              "AI 응답 속 $$ 짝이 깨져 뒤 문단 전체가 LaTeX 원문으로 보이던 문제 → 화면과 같은 경로(정리 → KaTeX)로 렌더 검사",
              "컨셉을 만들 때 전체 해설의 앞 6줄만 들어가던 버그 → 소문항마다 자기 채점기준을 넘기도록 수정",
              "기출 등록: 원본 문제지를 직접 구조화 → 손글씨 테스트 답안으로 첨삭 → 통과한 대학만 공개하는 체크리스트",
              "프롬프트에는 사용자 id 대신 '학생N'만 — 개인정보가 모델로 넘어가지 않게",
            ],
            media: { type: "image", frame: "phone", img: { src: "/media/surinet/app-6-summary.jpg", alt: "총점·강점·보완점 요약 화면", w: 900, h: 1957 } },
          },
          {
            title: "응시 — 문제지와 시계까지",
            blurb: "첨삭 전에 실제 시험처럼 풀게 했습니다. 시간 안에 써 낸 답안이어야 첨삭이 실전 연습이 됩니다.",
            bullets: [
              "문제지 + 시험 시계 → 응시 시작 → 시간 종료 → 답안 제출로 이어지는 흐름 (웹·앱 동일)",
              "대학 기출 243회분 전부에 실제 시험 시간을 표지·문항카드·모집요강에서 직접 조사해 입력",
              "수학만 등록된 시험은 배점 비율과 대학 문항카드의 예상 소요 시간으로 수학 몫만 계산",
            ],
            media: { type: "image", frame: "phone", img: { src: "/media/surinet/app-3-grading.jpg", alt: "앱에서 대학별 기출 선택", w: 900, h: 1957 } },
          },
        ],
      },
      {
        slug: "marketing",
        no: "02",
        title: "마케팅",
        headline: "광고비 대신, 첨삭 결과 자체를 콘텐츠로",
        summary: "실제 기출과 손글씨 답안으로 만든 카드뉴스·포스터·리플렛. 디자인부터 게시까지 직접 한 B2C 마케팅.",
        cover: { type: "image", frame: "none", img: { src: "/media/surinet/mk-open-event.jpg", alt: "출시 이벤트 — 무료 첨삭권 2회", w: 1080, h: 1350, pos: "center 35%" } },
        stats: [
          { v: "48명", k: "10월 가입 · 출시 이벤트와 앱 출시" },
          { v: "131명", k: "누적 가입 (내부 계정 제외)" },
          { v: "13장", k: "'AI 첨삭 vs 선생님' 카드뉴스" },
          { v: "2회 무료", k: "가입 즉시 첨삭권 지급" },
        ],
        body: [
          "수험생에게 'AI가 첨삭해 준다'는 말은 아무 의미가 없습니다. 믿게 만드는 건 실제 기출, 실제 손글씨, 실제 감점 사유입니다. 그래서 모든 콘텐츠를 실제 첨삭 결과로 만들었습니다.",
          "포스터·카드뉴스·리플렛·앱스토어 이미지까지 브랜드 블루 하나로 직접 디자인했습니다. 인스타 4:5 규격으로 만든 소재를 웹·앱 대시보드의 이벤트 캐러셀에도 그대로 올려, 한 번 만든 콘텐츠가 앱 안팎에서 같이 돌게 했습니다.",
        ],
        sections: [
          {
            title: "결과 — 월별 가입",
            blurb: "베타 1기 모집(5월)과 출시 이벤트·앱 출시(10월)에 가입이 몰렸습니다. 유료 광고 없이 콘텐츠와 이벤트만으로 낸 숫자입니다.",
            wide: true,
            media: { type: "image", frame: "win", img: { src: "/media/surinet/diagram-signups.jpg", alt: "월별 가입자 수 — 10월 48명, 누적 131명", w: 2400, h: 1500 } },
          },
          {
            title: "콘텐츠 — 'AI 첨삭 vs 선생님'",
            blurb: "서울과기대 기출 한 문항으로 13장짜리 카드뉴스를 만들었습니다.",
            bullets: [
              "학생 손글씨 답안을 보여 주고 '몇 점일까요?'에서 멈추게 한 뒤, AI 첨삭을 공개하는 구성",
              "첫 장은 가격 훅: 과외·학원에 한 달 50만 원씩 쓰는 대신",
              "답안·첨삭 화면은 서비스에서 그대로 캡처 — 꾸민 화면을 쓰지 않음",
            ],
            media: { type: "image", frame: "none", img: { src: "/media/surinet/mk-cardnews-05.jpg", alt: "카드뉴스 — 답은 0 < x ≤ 3, 몇 점일까요?", w: 1080, h: 1350, pos: "center 40%" } },
          },
          {
            title: "소식 — 이벤트, 대학 추가, 입점, 앱 출시",
            blurb: "가입하면 첨삭권 2회를 바로 주는 출시 이벤트로 시작해, 대학이 늘 때마다 카드 한 장(경북대·부산대, 한국항공대·서울과기대, 한국외대·광운대), 제휴 입점과 앱 출시도 같은 틀로 알렸습니다. 옆으로 넘겨 보세요.",
            media: {
              type: "gallery",
              size: "lg",
              images: [
                { src: "/media/surinet/mk-open-event.jpg", alt: "출시 이벤트 — 무료 첨삭권 2회", w: 1080, h: 1350 },
                { src: "/media/surinet/mk-univ-add.jpg", alt: "첨삭 대학 추가 — 경북대·부산대", w: 1080, h: 1350 },
                { src: "/media/surinet/mk-deepfinal.jpg", alt: "딥파이널 모의고사 수리넷 입점", w: 1080, h: 1350 },
                { src: "/media/surinet/mk-app-open.jpg", alt: "수리넷 공식 앱 출시", w: 1080, h: 1350 },
                { src: "/media/surinet/mk-cardnews-05.jpg", alt: "카드뉴스 — 몇 점일까요?", w: 1080, h: 1350 },
              ],
            },
          },
          {
            title: "오프라인 — 리플렛과 QR",
            blurb: "온라인 광고비를 쓰기 전에, 수험생이 실제로 모이는 곳에 직접 갔습니다.",
            bullets: [
              "논술고사장 앞과 학원가·독서실 영업 때 나눠 주는 접이식 리플렛 — 첨삭 화면, 첨삭 가능 대학, QR",
              "인스타 프로필·리플렛·명함의 QR이 모두 surinet.net으로 모이게",
              "검색 유입: Google Search Console · 네이버 서치어드바이저 · OG 메타",
            ],
            media: { type: "image", frame: "win", img: { src: "/media/surinet/mk-leaflet-1.jpg", alt: "수리넷 리플렛 바깥면", w: 1600, h: 1140 } },
          },
          {
            title: "가격 — 결제 장벽부터 낮췄다",
            blurb: "11월에 요금제를 다시 짰습니다. 고르는 단계가 많을수록 결제에서 빠져나갔기 때문입니다.",
            bullets: [
              "대학 선택·쿠폰 등록 없이 어느 대학이든 바로 첨삭",
              "LITE 월 12,900원(10회) · STANDARD 24,900원(30회) · ALL-IN-ONE 39,900원(하루 10회)",
              "대학 지원 통계·경쟁자 분포를 모든 요금제에 개방",
              "카드사 심사부터 정기결제 연동까지 직접 — 토스페이먼츠 빌링",
            ],
            media: { type: "image", frame: "win", img: { src: "/media/surinet/pitch-b2c.jpg", alt: "인스타·리플렛 마케팅 (B2C)", w: 1600, h: 900 } },
          },
        ],
      },
      {
        slug: "sales",
        no: "03",
        title: "영업",
        headline: "선생님, 관리형 독서실, 그리고 콘텐츠 입점",
        summary: "학원을 경쟁자가 아니라 고객으로 다시 정의하고, 제안서·영업 대본·방문 동선부터 제휴 계약까지 직접 만든 B2B 영업.",
        cover: { type: "image", frame: "win", img: { src: "/media/surinet/pitch-ecosystem.jpg", alt: "학생·선생님·콘텐츠사를 잇는 수리넷 생태계", w: 1600, h: 900 } },
        stats: [
          { v: "550여 곳", k: "전국 학원·독서실 리드" },
          { v: "6곳", k: "프랜차이즈 본사 제휴 제안서" },
          { v: "145회", k: "딥파이널 모의고사 입점" },
          { v: "2종", k: "현장 제안서 (학원 · 독서실)" },
        ],
        body: [
          "처음 계획은 학원에 무료 첨삭권을 뿌리는 것이었습니다. 컨택 전에 계산해 보니 학원 입장에서 우리는 핵심 매출을 대신하는 존재였고, 거절이 합리적이었습니다. 그래서 학원을 경쟁자가 아니라 고객으로 다시 정의했습니다. 선생님에게는 문제 생성과 채점 시간을 줄여 주는 도구로, 관리형 독서실에는 '수리논술 대비'라는 지점 차별점으로.",
          "그 정의에 맞춰 제품부터 바꿨습니다. 선생님용 학원 작업실(시험지 만들기·검토·학생 리포트)과 독서실 관리(학생 관리·학부모 리포트)를 웹과 앱에 넣은 뒤에 영업 자료를 만들었습니다. 수익 구조는 B2C 구독, 입점 콘텐츠 판매 수수료, 선생님·독서실 월 구독의 세 갈래입니다.",
        ],
        sections: [
          {
            title: "현장 영업 — 제안서, 대본, 방문 동선",
            blurb: "찾아가서 3분 안에 설명하고 두고 나올 수 있게 만들었습니다. 옆으로 넘겨 보세요.",
            media: {
              type: "gallery",
              size: "lg",
              images: [
                { src: "/media/surinet/sales-proposal-academy.jpg", alt: "학원 현장 제안서 — 도입 배경, 기능, 요금, 도입 절차", w: 1075, h: 1521 },
                { src: "/media/surinet/sales-script.jpg", alt: "폰으로 보며 말하는 영업 대본", w: 786, h: 2064 },
                { src: "/media/surinet/mk-leaflet-2.jpg", alt: "리플렛 안쪽면", w: 1600, h: 1140 },
              ],
            },
          },
          {
            title: "방문 설계 — 리드부터 동선까지",
            blurb: "어디를 먼저 갈지부터 데이터로 정했습니다.",
            bullets: [
              "전국 학원·관리형 독서실 550여 곳을 리스트업하고 지역별로 묶음",
              "수리논술 수요가 몰린 목동부터 하루 방문 동선을 설계",
              "학원용·독서실용 제안서를 따로: 도입 배경 → 기능 → 요금 → 도입 절차를 한 장 앞뒤로",
              "상황별 멘트를 정리한 폰용 영업 대본 — 처음 만나는 원장님 앞에서도 같은 순서로",
            ],
            media: { type: "image", frame: "win", img: { src: "/media/surinet/pitch-b2b.jpg", alt: "선생님과 관리형 독서실이 쓰는 이유", w: 1600, h: 900 } },
          },
          {
            title: "본사 제휴 — 가맹점 하나씩이 아니라 본사 단위로",
            blurb: "독서실·스터디카페 프랜차이즈 본사 6곳에 맞춰 브랜드별 제안서를 만들었습니다.",
            bullets: [
              "브랜드마다 보고서형·표 양식 두 가지로 작성 — 본사 결재 문서에 그대로 붙일 수 있게",
              "지점 단체 주문과 본사 화이트라벨 두 갈래로 제안",
              "관리형 독서실 수험생에게 '수리논술 대비'를 지점 차별점으로",
            ],
            media: { type: "image", frame: "win", img: { src: "/media/surinet/ipad-2-home.jpg", alt: "수리넷 홈 화면 — 이벤트·공지·일정", w: 1600, h: 1200 } },
          },
          {
            title: "콘텐츠 입점 — 딥파이널 모의고사",
            blurb: "현직 강사·연구원이 출제한 모의고사를 수리넷에 들였습니다. 입점은 매출보다 브랜딩입니다. 검증된 콘텐츠사가 들어온 플랫폼이라는 신뢰가 다음 입점을 부릅니다.",
            bullets: [
              "딥클래스 모의고사 145회 입점: 1회 19,900원 · 5회 세트 79,900원, 회차마다 AI 첨삭 1회",
              "구매자만 문항지 열람(구매자 정보 워터마크), 180일 이용 — 제휴 콘텐츠가 새지 않는 구조",
              "가격·정산·환불·이용기간·저작권을 담은 입점 계약서를 직접 작성해 체결",
            ],
            media: { type: "image", frame: "win", img: { src: "/media/surinet/pitch-partner.jpg", alt: "입점은 브랜딩이자 판매 채널, 생태계의 시작", w: 1600, h: 900 } },
          },
        ],
      },
      {
        slug: "app",
        no: "04",
        title: "앱 출시",
        headline: "웹 서비스를 iOS·Android 앱으로, 심사부터 운영까지",
        summary: "Expo·React Native로 웹과 같은 규칙을 가진 앱을 만들어 두 스토어에 출시하고, 인앱결제·심사·OTA 업데이트까지 혼자 운영.",
        cover: { type: "image", frame: "phone", img: { src: "/media/surinet/app-2-home.jpg", alt: "수리넷 앱 홈 — 이벤트·공지·일정", w: 900, h: 1957 } },
        stats: [
          { v: "2026.10", k: "App Store · Google Play 출시" },
          { v: "StoreKit 2", k: "iOS 인앱 구독 · 서버 서명 검증" },
          { v: "OTA", k: "심사 없이 수정 배포 (EAS Update)" },
          { v: "3곳 동기화", k: "웹 · 앱 · 백엔드 같은 규칙" },
        ],
        body: [
          "수험생은 답안을 폰으로 찍습니다. 웹에서 사진을 올리는 몇 단계가 그대로 이탈 지점이었고, 그래서 앱을 만들었습니다. 찍어서 바로 제출하고, 결과는 소문항별로 넘겨 보고, 이벤트·공지·일정은 홈에서 한 번에 봅니다.",
          "1인 운영이라 앱이 웹과 다른 규칙을 들고 있으면 버그가 두 배가 됩니다. 첨삭 쉬는 대학, 대학 순서, 학과 목록, 요금제 표시, 합격 예측 공식, AI 응답 정리 규칙까지 웹·앱·백엔드가 같은 규칙을 들고 있도록 동기화 목록으로 관리했습니다.",
        ],
        sections: [
          {
            title: "만든 것 — 찍고, 올리고, 소문항별로 본다",
            blurb: "홈 → 대학별 기출 선택 → 감점된 줄 표시 → 감점 사유와 고친 풀이 → 총점·강점·보완점 요약. 옆으로 넘겨 보세요.",
            media: {
              type: "gallery",
              size: "lg",
              images: [
                { src: "/media/surinet/app-2-home.jpg", alt: "홈 — 이벤트·공지·일정", w: 900, h: 1957 },
                { src: "/media/surinet/app-3-grading.jpg", alt: "대학별 기출 선택", w: 900, h: 1957 },
                { src: "/media/surinet/app-4-result.jpg", alt: "감점된 줄까지 짚어 주는 첨삭", w: 900, h: 1957 },
                { src: "/media/surinet/app-5-feedback.jpg", alt: "감점 사유와 수정된 풀이", w: 900, h: 1957 },
                { src: "/media/surinet/app-6-summary.jpg", alt: "총점·강점·보완점 요약", w: 900, h: 1957 },
              ],
            },
          },
          {
            title: "결제 — 플랫폼마다 다른 규칙",
            blurb: "스토어 정책상 iOS 앱 안의 디지털 상품은 인앱결제로만 팔 수 있습니다. 웹 결제와 같은 이용권이 나오도록 서버에서 맞췄습니다.",
            bullets: [
              "iOS: StoreKit 2 인앱 구독 — 앱이 받은 서명 거래를 서버가 검증하고, App Store Server Notifications V2로 갱신 상태를 받아 웹과 같은 이용권 지급",
              "Android: 앱에 결제 화면 없이, 웹에서 결제한 이용권을 그대로 사용",
              "웹과 앱에서 이중 구독이 생기지 않게 서버에서 막음",
            ],
            media: { type: "image", frame: "win", img: { src: "/media/surinet/ipad-6-stats.jpg", alt: "희망 학과 지원 통계 화면", w: 1600, h: 1200 } },
          },
          {
            title: "심사와 운영 — 거절도 제품 개선으로",
            blurb: "심사 거절과 기기별 버그를 하나씩 원인까지 내려가 고쳤습니다.",
            bullets: [
              "심사 거절(2.1(b)): 심사 기기의 스토어 가격이 원화가 아니면 가격 비교가 실패해 결제 버튼이 전부 '준비 중'으로 잠김 → 원화일 때만 비교하도록 고쳐 재제출",
              "EAS Update로 JS 수정은 심사 없이 배포, 앱 버전별 사용자에게 OTA를 따로",
              "안드로이드 업로드의 'Unsupported FormDataPart' 오류 → multipart 본문을 직접 조립",
              "시험 중 화면 꺼짐 방지, 시계는 기기에 저장해 앱을 껐다 켜도 이어짐",
            ],
            media: { type: "image", frame: "none", img: { src: "/media/surinet/mk-app-open.jpg", alt: "수리넷 공식 앱 출시 카드", w: 1080, h: 1350, pos: "center 45%" } },
          },
        ],
      },
    ],
  },
  {
    slug: "ax-talent-war",
    title: "AX 인재전쟁 본선 — Trusted CEO Agent",
    tagline: "지원 5,300명 중 본선 60명. '믿고 결재할 수 있는' CEO 의사결정 에이전트",
    tags: ["AI 에이전트", "문제 정의", "상위 1%"],
    card: "ax",
    role: "기획·분석·구현·발표 1인 전 과정",
    timeline: "2026.07 · OpenAI × 조코딩 AX 파트너스 · 삼일PwC",
    intro:
      "\"AX 인재는 무엇일까?\" 회사도, 청년들도 이 질문에 답을 찾기 어렵습니다. 수요는 있는데 공급이 제대로 이뤄지지 않고, 그 병목은 \"AX·AI가 중요한 건 알겠어. 근데 어떤 게 AX를 잘하는 건데?\"라는, 정량적이지 않은 평가에 모두가 혼란에 빠진 데 있습니다. OpenAI × 조코딩 파트너스 AX 인재전쟁은 이 해답을 함께 고민하려는 자리였습니다.",
    stats: [
      { v: "상위 1%", k: "5,300명 → 본선 60명" },
      { v: "3시간", k: "본선 제한시간" },
      { v: "1.27 → −0.20", k: "보고 ROAS → 실질 ROAS" },
      { v: "연 28억", k: "5일 뒤 자동 갱신될 계약" },
    ],
    story: [
      "5,300명의 지원자와 카카오·무신사·삼일PwC 등 대기업 C레벨 심사위원이 모여 해커톤을 진행했습니다. 예선조차 문제가 주어지지 않았습니다. 언급된 회사 중 한 곳을 골라 스스로 문제를 정의하고 AI로 해결하는 것이 과제였고, 저는 삼일PwC를 골라 '회계·자문 업무에서 AI 산출물의 검증 비용이 오히려 늘어나는 문제'를 정의해 검증 게이트가 달린 Codex 플러그인을 만들었습니다. 60명 안에 들어 본선에 진출했고, 본선은 3시간 안에 가상 지주사 CEO를 위한 의사결정 에이전트를 설계·구현해 채용 결정권자 앞에서 1:1 시연하는 것이었습니다. 프롬프트 로그는 전량 제출, 가공 시 실격이었습니다.",
      "4개사 60여 개 파일의 데이터룸을 전수 분석해 이슈 10건을 뽑고, 개별 심각도가 아니라 유형으로 묶었습니다. 가장 빈번한 패턴은 '부서가 보고하는 지표와 결정에 필요한 지표가 다르다'였습니다. 마케팅이 ROAS 1.27로 보고한 인플루언서 계약은 공헌이익 기준 −0.20이었고, 아무도 그 계산을 하지 않은 채 닷새 뒤 연 28억이 자동 갱신될 상황이었습니다. 전환율은 최고였지만 반품률 13.1%·쿠폰중복 36%·재구매율 8.5%를 보면 문제는 인플루언서가 아니라 계약·프로모션 구조였기에, 해지 대신 조건부 재협상을 권고했습니다.",
      "에이전트는 LLM을 입구(자연어 해석)와 출구(서술)에만 두고 계산은 전부 결정적 코드로 분리했습니다. 재실행하면 같은 값이 나오니 수치 창작이 구조적으로 막힙니다. 모든 수치에 검증·원본·추론·미확인의 신뢰등급을 자동 부여해 등급이 곧 '누가 검토해야 하는가'의 라우팅이 되게 했고, 근거 그래프에는 채택한 가설뿐 아니라 데이터가 기각한 가설까지 남겼습니다.",
      "본선에서 탈락했습니다. \"데이터를 어떻게 분류했고 그래프 노드에 무엇이 들어가는가\"라는 질문에 답하지 못했기 때문입니다. 답은 제출한 설계 문서 안에 있었지만, 구현을 AI에 위임한 뒤 제 것으로 소화하지 않았습니다. 심사평은 \"비즈니스는 훌륭하나 기술이 부족하다\". 이후 격주로 기업 하나를 분석해 프로토타입까지 만드는 훈련 체계를 운영 중이고, AI 산출물을 노트 없이 30초 안에 설명하지 못하면 다음 단계로 넘어가지 않는 '회수' 절차를 넣었습니다. 무엇보다 대기업들이 지금 고민하고 있는 것, 시대가 무엇을 원하는지 알게 된 계기였습니다.",
    ],
    services: ["문제 정의", "데이터룸 분석", "에이전트 설계", "결정적 분석 엔진", "근거 그래프 UI", "1:1 시연"],
    tools: ["python", "pandas", "http api", "cytoscape.js", "llm orchestration", "codex plugin"],
    hero: { type: "image", frame: "none", img: { src: "/media/ax-judges.jpg", alt: "AX 인재전쟁 본선 현장 — 삼일회계법인 파트너 심사", w: 1500, h: 882, pos: "left center" } },
    sections: [
      {
        title: "예선 — 검증 가능한 AI 산출물",
        blurb: "회계·자문 업무에서 AI 산출물의 신뢰 검증 비용이 오히려 늘어나는 문제를 정의했습니다.",
        bullets: [
          "AI의 모든 주장을 조서(workpaper)로 남기고, 인용·수치 자동 검증 게이트를 통과해야 산출물이 확정",
          "허위 인용 · 데이터 변조 · 원천 누락 · API 장애 등 실패 시나리오 6종 테스트 픽스처",
          "\"실패해야 할 때 실패하는지\"를 검증하는 Codex 플러그인",
        ],
        media: { type: "image", frame: "none", img: { src: "/media/ax-poster.png", alt: "OpenAI × 조코딩 AX 파트너스 인재전쟁 포스터", w: 960, h: 960 } },
      },
      {
        title: "본선 — 3시간, 1인, 오프라인 시연",
        blurb: "외부 의존성 0으로 시연 안정성을 확보했습니다.",
        bullets: [
          "Python 분석 엔진 — 주최 제공 산식만 사용, 결정적 재현 보장",
          "로컬 API 서버 + 단일 HTML 프런트 (Cytoscape 근거 그래프)",
          "기한 감시 · 부작위 방지 — 무대응 시 조건변경 통보 상신 자동 대기",
          "자연어 입력 → LLM 해석(사람 확인) → 결정적 재계산 → 이전 판단과 diff",
        ],
      },
      {
        title: "AX에 대해 깨달은 것",
        blurb: "주최사의 AI 제품 9종을 문제 정의 → 기획 → 구현의 역순으로 되짚으며 얻은 결론.",
        bullets: [
          "기업은 \"AI가 다 해준다\"를 팔지 않는다 — 팔리는 것은 사람이 이해하며 통제하는 자동화",
          "경영진용 AI가 CFO부터 시작된 이유는 신뢰 — AI 도입의 병목은 성능이 아니라 검증 가능성",
          "AX의 승부처는 모델이 아니라 문제 정의 → 기획 → 구현의 정합성. 의사결정 구조를 다시 설계하는 프로젝트",
        ],
      },
    ],
  },
  {
    slug: "hhi-hr-rag",
    title: "HD현대중공업 HR RAG 챗봇",
    tagline: "사규 문서로 답하는 사내 HR 챗봇을 단독 구축·배포 (마이메타 협업 데모)",
    tags: ["RAG", "보안", "풀스택", "협업"],
    card: "hhi",
    role: "기획 참여 · 백엔드/프론트/인프라 단독 구현",
    timeline: "2026.05 – 06",
    intro:
      "마이메타와 협업해 HD현대중공업 사규 기반 한국어 RAG 챗봇을 만들었습니다. FastAPI + ChromaDB + Next.js로 구축·배포했고, 사규를 외부로 내보낼 수 없다는 본사업 제약을 데모 단계에서 아키텍처로 먼저 풀었습니다.",
    stats: [
      { v: "8단계", k: "RAG 파이프라인" },
      { v: "8,520줄", k: "Python · TypeScript" },
      { v: "38건", k: "pytest 전부 통과" },
      { v: "4×4", k: "역할 × 민감도 RBAC" },
    ],
    story: [
      "기획안은 명확했지만 실제 사내 데이터 없이 RAG 성능을 검증해야 했습니다. 검색 품질은 정성 평가로 판단이 어려워서, AI로 시드 쿼리 30종을 만들고 기대 키워드 포함·금지어 미포함·기대 출처 인용·기대 컬렉션 히트 네 가지 기준으로 자동 채점하는 회귀 테스트 구조를 만들어 해결했습니다.",
      "또 하나의 제약은 '사규는 외부로 나갈 수 없다'였습니다. 데모는 외부 LLM API(Gemini)로 시연하되, 본사업에서는 사내 GPU의 자체 LLM으로 데이터 송신 없이 전환해야 했습니다. 그래서 LLMProvider 추상화 레이어를 두고 \"백엔드 어디서도 SDK를 직접 호출하지 말 것\"을 코드 가드레일로 못박았습니다. 환경변수 하나로 구현체가 바뀌고, vLLM 전환은 파일 1개 추가로 끝납니다.",
      "권한은 LLM에게 맡기지 않았습니다. retriever 단계에서 user_clearance보다 높은 민감도의 청크를 잘라내므로, 권한 밖 정보는 프롬프트에 아예 들어가지 않습니다. 검색 결과가 있어도 거리 임계값을 넘으면 \"규정에서 확인되지 않습니다\"로 분기해 얼버무리는 답변을 원천 차단했습니다.",
    ],
    services: ["기획 참여", "RAG 파이프라인 설계", "LLM 추상화 레이어", "RBAC 설계", "SSE 스트리밍 UI", "회귀 테스트셋", "배포·인프라"],
    tools: ["python 3.12", "fastapi", "chromadb", "gemini", "presidio", "next.js 14", "tailwind", "docker", "railway", "vercel", "cloudflare"],
    links: [{ label: "데모 사이트", href: "https://hhi-demo.surinet.net" }],
    hero: { type: "video", src: "/media/hhi-demo.mp4", poster: "/media/hhi-demo-poster.jpg" },
    sections: [
      {
        title: "RAG 파이프라인 8단계",
        blurb: "PDF에서 벡터 인덱스까지, 민감도 분류와 암호화를 통과해야 검색 대상이 됩니다.",
        bullets: [
          "PyMuPDF 텍스트 추출 → Gemini Vision OCR 폴백 (tesseract 의존성 0)",
          "Presidio PII 마스킹 → 청킹 800자 / 120 overlap",
          "LLM 민감도 자동 분류 (public · internal · confidential · secret)",
          "임베딩 3072차원 → Fernet 암호화 저장 → Chroma 인덱싱",
          "실 사규 형식 PDF 7종 · 5개 컬렉션 · 58청크 인덱싱",
        ],
      },
      {
        title: "권한 밖 정보는 LLM에 도달하지 않는다",
        blurb: "4역할 × 4민감도 매트릭스를 config.yaml에 선언하고, retriever가 먼저 걸러냅니다.",
        bullets: [
          "임직원 / HR담당 / HR임원 / Admin × public / internal / confidential / secret",
          "프롬프트 조립 전에 청크가 사라지므로 프롬프트 인젝션으로도 우회 불가",
          "top-1 cosine distance > 0.5 → no_context 분기, 환각 대신 \"확인되지 않습니다\"",
          "JWT + bcrypt, rate limit, WebSocket 30초 단명 티켓, 감사 로그(질의·인용·IP)",
        ],
      },
      {
        title: "스트리밍, Diff, 출처 인용",
        blurb: "답변이 어디서 왔는지 항상 보이도록 만든 사용자 경험.",
        bullets: [
          "SSE 토큰 스트리밍 + 12ms/글자 적응형 타자기 (자체 ReadableStream 파서)",
          "\"달라/변경/차이\" 의도 감지 → 동일 문서 두 버전 diff + LLM 의미 요약",
          "출처 칩(문서명·조항·페이지·distance) 백엔드 자동 부착",
          "domains/{id}/config.yaml + prompts/system.md — 다른 회사 도메인 추가 시 코드 무변경",
        ],
        media: { type: "image", frame: "win", img: { src: "/media/hhi-demo-home.png", alt: "HD현대중공업 HR 비서 데모 로그인 화면", w: 1440, h: 900 } },
      },
      {
        title: "트러블슈팅과 배운 점",
        blurb: "RAG의 품질은 프롬프트가 아니라 retrieval 설계에서 결정된다는 걸 체감했습니다.",
        bullets: [
          "Docker 한글 파일명 ASCII codec 에러 → LANG / LC_ALL=C.UTF-8",
          "재배포 시 Chroma 인덱스 소실 → /app/data 볼륨 마운트. \"상태가 있는 서비스는 저장 위치부터 설계\"",
          "LLM 민감도 분류 비결정성 → sensitivity_override로 중요 문서는 운영자가 고정",
          "본사업 로드맵: PADO 사내 검색 hybrid retrieval, vLLM 전환으로 데이터 외부 송신 0건",
        ],
      },
    ],
  },
  {
    slug: "evolve-search",
    title: "LLM 유도 진화 탐색 엔진",
    tagline: "FunSearch·AlphaEvolve 방식을 로컬에서 재구현해 조합론 미해결 문제에 적용한 개인 연구 프로젝트",
    tags: ["연구", "진화 알고리즘", "로컬 LLM"],
    card: "combi",
    role: "1인 개발",
    timeline: "2026.08.07 – 08.20",
    intro:
      "순수수학에 관심이 있어 시작했습니다. 로컬 LLM(Ollama, Qwen2.5-Coder)을 변이 연산자로, 코드 실행 기반 자동 채점기를 적합도 함수로 쓰는 진화 루프를 처음부터 설계·구현했습니다. LLM이 후보 함수를 생성하고, 채점기가 실행·점수화하고, 우수 함수를 프롬프트에 되먹여 사람이 못 짠 해를 자동으로 찾습니다.",
    stats: [
      { v: "40 · 81", k: "cap set n=5 · n=6 자동 발견" },
      { v: "0", k: "엔진 코어 외부 의존성" },
      { v: "1파일", k: "새 문제 추가 시 필요한 코드" },
      { v: "1초", k: "대시보드 폴링 주기" },
    ],
    story: [
      "핵심 설계는 채점기(Scorer)를 추상 인터페이스로 분리해 엔진과 문제를 완전히 디커플링한 것입니다. 엔진 코드에는 특정 문제 지식이 전혀 없고, problems/ 폴더에 클래스 파일 하나만 추가하면 레지스트리가 자동 등록합니다. 엔진·UI·CLI를 수정하지 않고 새 조합론 문제로 확장되는 플러그인 아키텍처입니다.",
      "LLM이 만든 코드는 신뢰할 수 없으므로 서브프로세스 + 타임아웃으로 샌드박스에 격리했습니다. 무한루프·크래시·예외가 나도 엔진은 죽지 않고 {valid: False}로 처리합니다. 세대별 상태는 JSON 체크포인트로 저장돼 Ctrl-C 후 재실행해도 집단·이력·최고해가 이어집니다.",
      "cap set 벤치마크로 엔진을 검증한 뒤(진화적 개선 확인, n=5 → 40개, n=6 → 81개) 조합 설계(Florentine Rectangle) 미해결 인스턴스로 확장했습니다. 다양성 붕괴(국소최적 수렴)는 temperature 조정과 다양성 주입으로 완화했고, 엔진 로직은 LLM 없이 도는 유닛/통합 테스트로 검증합니다.",
    ],
    services: ["문제 정의", "진화 루프 설계", "채점기 추상화", "샌드박스 격리", "체크포인트", "실시간 대시보드", "테스트"],
    tools: ["python", "ollama", "qwen2.5-coder", "fastapi", "진화 알고리즘", "pytest"],
    hero: { type: "video", src: "/media/combi-demo.mp4", poster: "/media/combi-demo-poster.jpg", landscape: true },
    sections: [
      {
        title: "진화 루프 — LLM은 변이 연산자, 채점기는 적합도",
        blurb: "DeepMind FunSearch / AlphaEvolve 계열 방법론을 로컬 환경에서 재구현했습니다.",
        bullets: [
          "로컬 LLM이 후보 함수 생성 → 채점기가 실행·점수화 → 우수 함수를 프롬프트에 되먹임",
          "Scorer = ABC + registry. 엔진에는 문제 지식 0, problems/에 파일 하나 추가로 확장",
          "다양성 붕괴 대응 — temperature 조정 · 다양성 주입",
          "세대별 JSON 체크포인트로 중단·재개",
        ],
        media: { type: "image", frame: "win", img: { src: "/media/combi-demo-poster.jpg", alt: "실시간 진화 대시보드 — 세대별 최고 점수, 유효율, LLM 시도 목록", w: 1440, h: 938 } },
      },
      {
        title: "실시간 대시보드",
        blurb: "백엔드는 엔진을 구동만 하는 얇은 레이어. 1초 폴링으로 탐색 과정을 봅니다.",
        bullets: [
          "누적 최고 / 세대별 후보 / 유효율 3개 라인, 신기록 갱신 순간 강조",
          "이번 세대 LLM 시도 목록 — 무효·새 함수·점수를 한 줄씩",
          "현재 최고 함수 코드와 최근 50줄 로그",
          "신뢰할 수 없는 코드는 서브프로세스 + 타임아웃 — 크래시가 나도 엔진은 산다",
        ],
      },
    ],
  },
  {
    slug: "jeonse-hackathon",
    title: "서울 전세 보증금 예측",
    tagline: "130만 건 거래 데이터로 회귀 모델을 만들어 교내 데이터 사이언스 해커톤 우승",
    tags: ["ML", "해커톤 우승", "발표"],
    card: "jeonse",
    role: "디자인 · 발표 · 개발",
    timeline: "2026.05 – 06",
    intro:
      "\"숙달된 데이터 사이언스 학과 학생들을 상대로 AI를 활용해 이길 수 있는가?\" 도메인 지식이 전무한 상태에서 참가해, CV RMSE·발표·인사이트 세 축 모두에서 좋은 평가를 받고 우승했습니다.",
    stats: [
      { v: "6,768만원", k: "CV RMSE (log 0.5782)" },
      { v: "1.34M", k: "train rows · 12년" },
      { v: "35개", k: "신규 변수 (5-Fold OOF)" },
      { v: "< 1%", k: "5-Fold 변동" },
    ],
    story: [
      "저에게 이 대회는 '처음 마주친 도메인을 나만의 프로세스로 이해할 수 있는가'의 시험대였습니다. 문제 정의 → 기획 → 구현의 순서를 지켰습니다. 주최 측 데이터와 문제를 전부 AI에 넣고 정리한 md를 두세 번 읽어 마스터 문제와 파생 문제를 잡고, 어떤 모델·몇 fold·어떤 변수가 중요한지 AI와 발산·수렴을 반복해 계획을 하나로 모은 뒤, 구현은 AI가 만들고 제가 검토했습니다.",
      "차별점은 데이터를 오래 들여다본 데서 나왔습니다. train Y의 99.5% 분위가 정확히 58,000만원, area 99.7% 분위가 test의 max와 소수점까지 일치했습니다. 운영진이 넣은 노이즈 패턴이었고, 분위수 기준으로 정밀 절단해 97.3%를 보존했습니다. 같은 동 안에서도 도로명별 분산이 동 전체 분산의 71%라는 것도 발견해, Bayesian smoothing을 건 road_mean_Y_smooth가 Feature Importance 1위가 됐습니다.",
      "누수는 원천 차단했습니다. 모든 target encoding은 5-Fold OOF, 시계열 변수는 shift(1) 후 rolling, unseen 카테고리는 global mean fallback. LightGBM·XGBoost·CatBoost를 로그 공간에서 0.55 / 0.30 / 0.15로 가중 앙상블해 단독 최고 모델 대비 개선했고, 폴드 간 변동은 1% 이내였습니다.",
    ],
    services: ["문제 정의", "EDA·정제", "feature engineering", "모델링·앙상블", "인사이트 50개", "발표 자료 디자인", "발표"],
    tools: ["python", "pandas", "lightgbm", "xgboost", "catboost", "scikit-learn", "matplotlib", "parquet"],
    hero: { type: "image", frame: "none", img: { src: "/media/jeonse-talk-1.jpg", alt: "해커톤 발표 장면 — Feature Engineering 슬라이드", w: 1200, h: 1600 } },
    sections: [
      {
        title: "발표 슬라이드 11장",
        blurb: "정제 · 도로명 · 교호작용 · OOF — 네 기둥의 설계.",
        media: { type: "gallery", images: slides },
      },
      {
        title: "인사이트 8가지",
        blurb: "50개 인사이트를 명제 + 정량 근거 형식으로 정리했고, 그중 발표에 올린 것들입니다.",
        bullets: [
          "노이즈는 분위수 절단선에 있었다 — Y 99.5% / area 99.7%",
          "가격은 동이 아니라 도로명에서 결정된다 — 분산의 71%",
          "강남 프리미엄은 1.13배에 불과 (5.8억 캡 후)",
          "작은 평수가 ㎡당 1.54배 비싸다 — 역원룸 효과",
          "역세권 임계점은 500m, 300m 이내는 소음 디스카운트",
          "연립다세대가 금리에 가장 민감 — 1%p당 −23%",
          "마포 스타벅스 역설 — 많을수록 가격이 낮다, 서울 평균과 반대",
        ],
        media: { type: "image", frame: "none", img: { src: "/media/jeonse-talk-2.jpg", alt: "해커톤 발표 장면 — 전처리 과정 슬라이드", w: 1200, h: 1600 } },
      },
      {
        title: "카테고리별로 가격을 만드는 변수가 다르다",
        blurb: "아파트·오피스텔·연립다세대의 결정 메커니즘을 교호작용 변수 5개로 차등 학습했습니다.",
        bullets: [
          "아파트 — 면적·Y 상관 0.541, 금리 1%p 영향 −13.1%",
          "오피스텔 — 0.479, −16.3%, 신축 여부",
          "연립다세대 — 0.287, −23.1%, 건물나이·동 위치",
          "age_x_type, floor_x_type, station_prox_x_type 등 교호작용 5개",
        ],
      },
    ],
  },
  {
    slug: "stockchat",
    title: "스톡챗 — 토스증권 API AI 거래 앱",
    tagline: "자연어로 시세·자산을 조회하고 매매를 제안받는 챗 기반 증권 앱, 규칙 기반 자동매매까지",
    tags: ["핀테크", "AI 에이전트", "모바일"],
    card: "stockchat",
    role: "1인 개발",
    timeline: "2026.07.07 – 07.23",
    intro:
      "토스·카카오페이가 증권 앱 시장을 양분한 이유는 '간소화'였습니다. 그 다음은 챗이라고 봤습니다. 토스증권 Open API로 실계좌를 연결해, 대화로 조회하고 제안받고, 자연어로 등록한 전략을 스케줄러가 실행하는 앱을 혼자 만들었습니다.",
    stats: [
      { v: "13,757줄", k: "TS 파일 162개" },
      { v: "37개", k: "REST 엔드포인트" },
      { v: "14개", k: "백엔드 모듈" },
      { v: "10개", k: "AI 함수 도구" },
    ],
    story: [
      "\"삼성전자 10주 사줘\", \"내 포트폴리오 분석해줘\" 같은 말에 GPT가 function calling으로 시세 조회·종목 검색·포트폴리오 집계 같은 실제 도구를 실행해 답합니다. 추측이 아니라 실데이터로 답하는 구조입니다. 다만 AI는 주문을 절대 직접 체결하지 않습니다. propose_order로 제안만 하고, 5분 TTL의 1회용 proposalId를 발급해 사용자가 확인 버튼을 눌러야 실제 주문이 나갑니다. 환각 한 번이 금전 사고가 되는 구조를 처음부터 막았습니다.",
      "돈은 float으로 계산하지 않았습니다. 전 구간에서 금액을 문자열 decimal로 주고받고 연산은 decimal.js로만. 원화·달러는 통화별로 분리 보관하고 총자산 표시처럼 환산이 필요한 지점에서만 환율을 적용합니다.",
      "토스 OAuth는 클라이언트당 유효 토큰이 1개라 재발급이 겹치면 서로의 토큰을 죽입니다. Redis 공유 캐싱 + 분산락으로 재발급 구간만 직렬화했고, Redis Lua 토큰 버킷으로 API 그룹별 레이트리밋을 걸었습니다. 자동매매의 리스크 게이트(일손실·유니버스·주문·포지션·예산 상한)는 IO 없는 순수 함수로 떼어내 단위 테스트로 검증했습니다.",
    ],
    services: ["제품 컨셉", "백엔드 설계", "AI 함수 호출 설계", "자동매매 엔진", "모바일 앱", "보안·인증"],
    tools: ["nestjs", "typescript", "postgresql", "prisma", "redis", "bullmq", "decimal.js", "zod", "openai", "react native", "expo", "tanstack query", "vitest"],
    hero: { type: "video", src: "/media/stockchat-demo.mp4", poster: "/media/stockchat-demo-poster.jpg", aspect: "626 / 1080" },
    sections: [
      {
        title: "AI 챗 — 제안은 하되 체결은 하지 않는다",
        blurb: "도구 10종을 정의하고 GPT가 직접 호출합니다. 토큰과 도구 실행 상태는 SSE로 실시간 스트리밍.",
        bullets: [
          "시세·차트·종목 검색·포트폴리오 집계·주문 미리보기 등 함수 도구 10종",
          "propose_order → 5분 TTL · 1회용 proposalId → 사용자 확인 시에만 체결",
          "성공·실패 모두 감사 로그 기록",
          "zod 스키마를 packages/shared에 두어 프론트·백 타입의 단일 진실 공급원",
        ],
      },
      {
        title: "자동매매 엔진과 리스크 게이트",
        blurb: "\"낙폭 과대 2차전지를 분할 매수\" 같은 전략을 등록하면 BullMQ가 주기 실행합니다.",
        bullets: [
          "interval / cron 전략을 BullMQ repeatable job으로 스케줄링",
          "실행 전 리스크 게이트: 일손실 한도 · 종목별 상한 · 1회 주문 상한 · 예산 한도",
          "리스크 판정은 순수 함수로 분리해 단위 테스트",
          "API 시크릿 AES 암호화, JWT 액세스·리프레시 회전, 리프레시 토큰은 해시 저장",
        ],
      },
      {
        title: "트러블슈팅",
        blurb: "로그에 아무것도 안 남는 문제들이 가장 오래 걸렸습니다.",
        bullets: [
          "자산이 0원으로 표시 — 같은 응답 안에서 필드마다 구조가 달랐음 ({krw,usd} vs {amount:{krw,usd}}). 두 형태 모두 수용",
          "iOS에서만 즉시 종료 — UI 스레드 워클릿 완료 콜백이 JS 함수를 재귀 호출. New Architecture에서 크래시 → 표준 반복 API로 교체",
          "세션을 찾을 수 없음 — 서버 {sessionId} vs 공유 타입 {id}. 서버 응답을 공유 스키마에 맞춤",
        ],
      },
    ],
  },
  {
    slug: "feeder",
    title: "〈Feeder〉 — 미대 협업 인터랙티브 설치",
    tagline: "하드웨어를 한 번도 만져본 적 없는 CS 전공자가 AI와의 대화만으로 기구·전자·제어를 끝까지 만든 기록",
    tags: ["임베디드", "아트 협업", "AI 페어"],
    card: "feeder",
    role: "기계·전자·제어 전체 설계 및 구현 (미대생 파트너: 컨셉·조형)",
    timeline: "2026.05 – 진행 중",
    intro:
      "관객이 매트 위에 누워 위를 바라보면, 장치 하단의 적외선 센서 4개가 얼굴이 어느 방향에 가장 가까운지 감지하고 해당 방향의 노즐에서만 우유가 토출되는 자동 수유 기계입니다. 돌봄·의료·의례의 경계라는 파트너의 컨셉을 실제로 작동하는 물리 장치로 옮겼습니다.",
    stats: [
      { v: "5건", k: "기록한 실패 · 전부 원인 규명" },
      { v: "v1 → v6", k: "설계 문서 개정" },
      { v: "−55%", k: "부품 소싱 비용 (국내 유통 대비)" },
      { v: "4 × 4", k: "적외선 센서 × 다이어프램 펌프" },
    ],
    story: [
      "하드웨어 지식이 0이었기 때문에 AI를 '질문 문턱이 없는 튜터'로 썼습니다. “브레드보드 +/- 레일이 뭔데?”, “체크밸브는 왜 필요해?” 같은, 사람에게 묻기엔 너무 기초적인 질문을 끝까지 파고들 수 있었습니다. GND가 전압이 아니라 0V 기준점이라는 걸 이해한 순간 배선 문제 절반이 풀렸습니다.",
      "기구 설계는 버전 관리하듯 v1부터 v6까지 개정했습니다. 가장 중요한 결정은 v5에서 '작동 검증'과 '외장 제작'을 분리한 것 — 회로가 불안정한 상태에서 아크릴을 발주하는 사고를 막았습니다. 부품 소싱은 상품 페이지를 캡처해 사양을 교차 검증했고, 에어펌프로 잘못 고른 펌프, 안 맞는 체크밸브 사이즈, 5V 릴레이에 12V를 물리려던 실수를 사전에 걸렀습니다.",
      "가장 오래 걸린 문제는 모터 역기전력이었습니다. 며칠간 코드를 고쳤지만 필요했던 건 개당 50원짜리 플라이백 다이오드 4개였습니다. 물리 세계의 문제는 물리 부품으로 푼다는 것, 그리고 AI도 틀리므로(릴레이 코일 12V 안내) 데이터시트와 인쇄 표기가 최종 권위라는 것을 배웠습니다.",
    ],
    services: ["기구 설계 (v1–v6)", "BOM · 부품 소싱", "회로 구성", "Arduino 펌웨어", "디버깅", "아크릴 발주 도면", "시연 리스크 계층화"],
    tools: ["arduino uno", "c++", "sharp gp2y0a41", "r385 펌프", "4ch 릴레이", "1n4007", "python · matplotlib", "claude"],
    hero: { type: "image", frame: "none", img: { src: "/media/feeder-final.jpg", alt: "〈Feeder〉 완성품 — 아크릴 실린더와 알루미늄 프레임 위의 펌프 4개", w: 1066, h: 1600, pos: "center 40%" } },
    sections: [
      {
        title: "실패 기록 — 이게 진짜 내용이다",
        blurb: "다섯 번 실패했고, 다섯 번 다 원인을 찾았습니다.",
        bullets: [
          "센서 2개 간섭 — GND 기준점 흔들림 + 적외선 크로스토크 → 전원 레일 통합, 물리 간격 확보",
          "아두이노 소손 — Vin 12V 자체는 규격 내, GND 미연결/극성 반전 추정 → 연결 전 배선 사진 검토 프로토콜",
          "릴레이 작동 시 리셋 — 로그가 되감기는 패턴 = 브라운아웃 → 릴레이 코일 전원 분리(5V 5A)",
          "모터 역기전력 — 펌프가 무작위로 켜짐 → 플라이백 다이오드 1N4007 4개 병렬",
          "릴레이 접점 융착 — LED OFF인데 펌프 회전 → 채널 격리, 12V 직결 4방향 동시 분사로 전환",
        ],
        media: { type: "image", frame: "none", img: { src: "/media/feeder-making.jpg", alt: "브레드보드, 아두이노, 4채널 릴레이, 적외선 센서 4개 배선 과정", w: 1210, h: 1600, pos: "center" } },
      },
      {
        title: "도안에서 완성까지",
        blurb: "파트너의 스케치 → AI로 뽑은 형태 탐색 → 발주 도면 → 완성품.",
        media: { type: "gallery", images: [
          { src: "/media/feeder-plan.png", alt: "파트너의 초기 스케치 — 누운 관객 위의 장치", w: 1136, h: 1600 },
          { src: "/media/feeder-ai.jpg", alt: "AI로 탐색한 형태 이미지", w: 1176, h: 1600 },
          { src: "/media/feeder-plan2.png", alt: "기구 도안 — 실린더, 원판, 다리", w: 1153, h: 1600 },
          { src: "/media/feeder-final.jpg", alt: "완성품", w: 1066, h: 1600 },
        ] },
      },
      {
        title: "펌웨어 — 순간값이 아니라 지속성으로 판단",
        blurb: "노이즈가 심한 아날로그 센서 환경을 전제하고, 시간 축에서 검증하도록 설계했습니다.",
        bullets: [
          "센서당 20회 샘플링 평균으로 개별 측정 노이즈 제거, 거리 변환 12.08 · v^-1.058",
          "같은 센서가 3초 연속 잡혀야 '진짜 머리'로 확정 — 튀는 값은 streak 리셋으로 걸러짐",
          "시연 리스크 계층화: 우유 4방향 분사(12V만) / 센서 감지(아두이노만) / 자동 연동 — 통합 실패해도 모듈별 작동은 증명",
          "다음엔: 유도성 부하엔 무조건 플라이백 다이오드, 로직·액추에이터 전원 분리, 배선 전 회로도",
        ],
      },
    ],
  },
];

export const services = [
  { id: "define", title: "문제 정의", body: "주어진 질문을 데이터가 말하는 질문으로 다시 씁니다. \"갱신할 것인가\"가 아니라 \"검토 없이 자동 확정되는 구조를 어떻게 끊을 것인가\"처럼요.", icon: "target", color: "#111111" },
  { id: "prototype", title: "프로토타입", body: "덱이 아니라 배포된 제품으로 말합니다. 사규 RAG 챗봇, 증권 AI 거래 앱, CEO 의사결정 에이전트 — 전부 직접 만들어 돌렸습니다.", icon: "bolt", color: "#6366f1" },
  { id: "agents", title: "에이전트 설계", body: "LLM은 입구와 출구에만, 계산은 결정적 코드로. 권한은 retriever에서 먼저 자르고, 주문은 사람이 확인해야 나갑니다.", icon: "agent", color: "#0a84ff" },
  { id: "evals", title: "검증과 평가", body: "AI 생성 시드 쿼리 회귀 테스트, 명백 오답 통제 실험, 5-Fold OOF. 숫자로 증명되지 않으면 안 된 겁니다.", icon: "chart", color: "#17803d" },
];

export const companies = [
  "마이메타", "HD현대중공업", "삼일PwC", "OpenAI × 조코딩", "토스증권 API", "수리넷", "UTS 컨설팅", "데이터사이언스 동아리",
];

export const explorations = [
  { id: "playground", title: "프롬프트 플레이그라운드", note: "모델 나란히 비교" },
  { id: "trace", title: "에이전트 트레이스", note: "툴 호출 하나하나 펼쳐보기" },
  { id: "eval", title: "평가 대시보드", note: "버전별 통과율" },
  { id: "voice", title: "보이스 스케치", note: "첫 오디오까지 700ms" },
  { id: "cmd", title: "커맨드 바", note: "앱에게 뭐든 물어보기" },
  { id: "diff", title: "프롬프트 diff", note: "무엇이, 왜 바뀌었나" },
];

export const story = {
  heroLead: "도전하는 삶",
  heroRest: "AI라는 새로운 시대의 선두에 서기. 문제를 사랑하기(Problem Lover). 호기심과 책임감을 잃지 않기.",
  howIGotHere: [
    "2023년 OpenAI의 ChatGPT 출범 이후 세상은 완전히 달라졌고, 개인에게 이전과는 다른 것을 요구하기 시작했습니다. 2002년생인 저에게 세상은 \"앞서 잘된 사람들의 답지가 지금은 통하지 않는다\"고 말하는 것 같았습니다. 제가 해석한, 지금 2002년생이 가져야 할 능력은 두 가지입니다.",
  ],
  abilities: [
    {
      k: "호기심과 취미",
      v: "지식의 가치가 폭락한 지금, 폭등하는 가치는 호기심입니다. 무엇이든 물어볼 수 있는 시대에 차이를 만드는 건 '무엇을 궁금해하느냐'이고, 취미는 그 호기심이 어디를 향하는지 보여주는 가장 정직한 증거입니다. 창업 아이디어, 수학, 여행, 로봇, 브랜딩에 대한 글을 아래 Hobby에 블로그처럼 모아두는 이유입니다.",
    },
    {
      k: "인성",
      v: "앞으로 중요한 건 천재가 아니라 협업입니다. 전에도 중요했지만, AI가 개인의 생산성을 끌어올린 지금은 수용력·이해력·매력 같은 '사람 자체'가 팀의 결과를 가릅니다. 미대생과 함께 만든 설치 작품, 마이메타와의 데모, 강사 파트너십에서 배운 건 결국 기술이 아니라 사람과 일하는 법이었습니다.",
    },
  ],
  whereIStand: [
    "\"AX 인재는 무엇일까?\" 회사도, 청년들도 이 질문에 답을 찾기 어렵습니다. 수요는 있는데 공급이 제대로 이뤄지지 않고 있고, 그 병목은 \"AX·AI가 중요한 건 알겠어. 근데 어떤 게 AX를 잘하는 건데?\"라는, 정량적이지 않은 평가에 모두가 혼란에 빠진 데 있습니다. OpenAI × 조코딩 파트너스 AX 인재전쟁은 이 해답을 함께 고민하려는 자리였습니다.",
    "5,300명의 지원자와 카카오·무신사·삼일PwC 등 대기업 C레벨 심사위원이 모여 해커톤을 진행했습니다. 예선조차 문제가 주어지지 않았습니다. 언급된 회사 중 한 곳을 골라 스스로 문제를 정의하고 AI로 해결하는 것이 과제였고, 60명 안에 들어 본선에 진출했습니다. 본선에서는 가상 지주사의 데이터룸을 놓고 'CEO가 믿고 결재할 수 있는 판단'을 3시간 안에 만들어 채용 결정권자 앞에서 시연했습니다.",
    "거기서 본 것은 기술이 아니라 방향이었습니다. 기업이 AI에 기대하는 것은 '자동화'가 아니라 '검증 가능한 판단 보조'로 옮겨가고 있었고, 경영진용 AI가 CEO가 아니라 CFO부터 시작되는 이유는 신뢰였습니다. AI 도입의 병목은 성능이 아니라 검증 가능성이고, AX의 승부처는 모델이 아니라 문제 정의 → 기획 → 구현의 정합성이라는 것. 대기업들이 지금 고민하고 있는 것과 시대가 무엇을 원하는지 알게 된 계기였습니다.",
  ],
  experience: [
    { role: "1인 창업 · 수리넷", at: "AI 수리논술 첨삭 플랫폼, 베타 운영", when: "2026 – Now" },
    { role: "AX 인재전쟁 본선 (상위 1%)", at: "OpenAI × 조코딩 AX 파트너스 · 삼일PwC", when: "2026.07" },
    { role: "스톡챗 1인 개발", at: "토스증권 Open API AI 거래 앱", when: "2026.07" },
    { role: "HR RAG 챗봇 단독 구축", at: "마이메타 협업 · HD현대중공업 데모", when: "2026.05 – 06" },
    { role: "데이터 사이언스 해커톤 우승", at: "교내 데이터 사이언스 동아리", when: "2026.05" },
  ],
  now: [
    { k: "운영 중", v: "격주 기업 분석 → 프로토타입 훈련 체계" },
    { k: "만드는 중", v: "수리넷 베타 → 정식 런칭" },
    { k: "믿는 것", v: "AI 기능은 챗 박스가 아니라 리뷰 큐" },
  ],
};
