/*
 * 스토리에 들어가는 그림 중 글자가 많은 것은 이미지 대신 직접 그린다 (어느 화면에서든 선명하게).
 * 카드 너비에 맞춰 글자·간격이 같이 커지고 작아진다 (container query 단위).
 */

const PIPELINE = [
  { no: "01", kind: "code", title: "답안 업로드", lines: ["PDF·사진 여러 장", "대학·연도·회차 선택", "이용권 확인 후 1회 차감"] },
  { no: "02", kind: "llm", title: "페이지 OCR", lines: ["누운 사진은 코드가 먼저 세움", "확대 조각으로 나눠 읽기", "틀린 글씨도 고치지 않고 그대로"] },
  { no: "03", kind: "llm", title: "소문항별 자르기", lines: ["규칙 먼저, 안 되면 LLM", "잘라 온 답이 원문과 맞는지", "14자 조각 60% 일치로 검증"] },
  { no: "04", kind: "llm", title: "컨셉 분류", lines: ["어떤 접근으로 풀었는지 판정", "입학처 공식 컨셉 우선", "컨셉 1,758개 지식베이스"] },
  { no: "05", kind: "llm", title: "소문항마다 채점", lines: ["소문항 하나에 호출 하나", "입학처 채점기준 원문 최우선", "감점표 · 이어받은 오답 재감점 X"] },
  { no: "06", kind: "code", title: "후처리", lines: ["공식 배점 강제 · 합계 100", "빠진 문항은 미작성 0점", "범위 밖 제출은 자동 환불"] },
  { no: "07", kind: "code", title: "수식 검사", lines: ["화면과 같은 경로로 렌더 확인", "깨진 LaTeX만 다시 고침", "이상하면 '검토 필요' 표시"] },
  { no: "결과", kind: "result", title: "소문항별 첨삭", lines: ["점수 · 감점 사유", "학생 말투 그대로 고친 풀이", "실패하면 첨삭권 환불"] },
] as const;

export function PipelineDiagram() {
  return (
    <div className="dg pipe">
      <div className="dg-card">
        <div className="dg-legend">
          <span><i className="llm" />LLM 호출</span>
          <span><i className="code" />결정적 코드</span>
        </div>
        <ol className="dg-grid">
          {PIPELINE.map((b) => (
            <li key={b.no} className={`dg-box ${b.kind}`}>
              <span className="dg-no">{b.no}</span>
              <span className="dg-box-title">{b.title}</span>
              {b.lines.map((l) => <span key={l} className="dg-line">{l}</span>)}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const SIGNUPS: { m: string; v: number; note?: string }[] = [
  { m: "3월", v: 1 },
  { m: "4월", v: 1 },
  { m: "5월", v: 14, note: "베타 1기 모집" },
  { m: "6월", v: 12 },
  { m: "7월", v: 14 },
  { m: "8월", v: 4 },
  { m: "9월", v: 24 },
  { m: "10월", v: 48, note: "출시 이벤트 · 앱 출시" },
  { m: "11월", v: 14 },
];

export function SignupsChart() {
  const W = 800, H = 430, left = 40, right = 10, base = 380, scale = 6.2;
  const step = (W - left - right) / SIGNUPS.length, bw = step * 0.56;
  return (
    <div className="dg chart">
      <div className="dg-card">
        <p className="dg-title">월별 가입</p>
        <p className="dg-sub">내부 테스트 계정 제외 · 11월은 10일까지</p>
        <svg className="dg-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="월별 가입자 수 막대그래프">
          {[15, 30, 45].map((t) => (
            <g key={t}>
              <line x1={left} x2={W - right} y1={base - t * scale} y2={base - t * scale} stroke="#eef0f4" strokeWidth="1.5" />
              <text x={left - 10} y={base - t * scale + 6} textAnchor="end" fontSize="15" fill="#9a9db0">{t}</text>
            </g>
          ))}
          <line x1={left} x2={W - right} y1={base} y2={base} stroke="#e2e4ea" strokeWidth="1.5" />
          {SIGNUPS.map((d, i) => {
            const x = left + step * i + (step - bw) / 2, h = d.v * scale, y = base - h;
            const fill = d.m === "10월" ? "#2162dd" : d.m === "11월" ? "#c3d5f8" : "#8fb0ee";
            return (
              <g key={d.m}>
                <rect x={x} y={y} width={bw} height={Math.max(h, 3)} rx="8" fill={fill} />
                <text x={x + bw / 2} y={y - 10} textAnchor="middle" fontSize="20" fontWeight="700" fill="#0d131a">{d.v}</text>
                <text x={x + bw / 2} y={base + 30} textAnchor="middle" fontSize="16" fill="#51535f">{d.m}</text>
                {d.note && <text x={x + bw / 2} y={y - 38} textAnchor="middle" fontSize="15" fontWeight="700" fill="#2162dd">{d.note}</text>}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
