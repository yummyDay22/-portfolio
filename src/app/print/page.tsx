import type { Metadata } from "next";
import { projects, site } from "@/content/site";
import "./print.css";

export const metadata: Metadata = { title: "이호성 포트폴리오 (인쇄용)", robots: { index: false, follow: false } };

const ORDER = ["surinet", "ax-talent-war", "hhi-hr-rag", "stockchat", "jeonse-hackathon", "evolve-search"];
const SHORT: Record<string, string> = {
  surinet: "수리넷", "ax-talent-war": "AX 인재전쟁", "hhi-hr-rag": "HD현대중공업 HR RAG 챗봇", stockchat: "스톡챗", "jeonse-hackathon": "서울 전세 보증금 예측", "evolve-search": "LLM 유도 진화 탐색 엔진",
};

/* Print-only visuals per project: [hero image, extra figures] */
const VIS: Record<string, { hero?: { src: string; w: number; h: number }; phones?: string[]; figs?: { src: string; w: number; h: number; cap: string }[] }> = {
  surinet: { hero: { src: "/media/surinet-home.png", w: 2846, h: 1750 }, figs: [
    { src: "/media/surinet-compare.png", w: 1440, h: 900, cap: "수리넷 vs 대형 첨삭 학원 비교" },
    { src: "/media/surinet-features.png", w: 1440, h: 900, cap: "학생 풀이 vs AI 첨삭 결과 — 컨셉 분류가 입학처 기준으로 붙는다" },
  ] },
  "ax-talent-war": { hero: { src: "/media/ax-judges.jpg", w: 1500, h: 882 }, figs: [
    { src: "/media/ax-poster.png", w: 960, h: 960, cap: "OpenAI × 조코딩 AX 파트너스 인재전쟁" },
  ] },
  "hhi-hr-rag": { phones: ["/media/print-hhi-6.jpg", "/media/print-hhi-14.jpg", "/media/print-hhi-22.jpg"], figs: [
    { src: "/media/hhi-demo-home.png", w: 1440, h: 900, cap: "hhi-demo.surinet.net — 권한별 시연 계정" },
  ] },
  stockchat: { phones: ["/media/print-stock-14.jpg", "/media/print-stock-22.jpg", "/media/print-stock-30.jpg"] },
  "jeonse-hackathon": { hero: { src: "/media/jeonse-talk-1.jpg", w: 1200, h: 1600 }, figs: [
    { src: "/media/slides/jeonse-02.jpg", w: 1152, h: 648, cap: "전처리 — 분위수 절단선에서 운영진 노이즈 발견" },
    { src: "/media/slides/jeonse-03.jpg", w: 1152, h: 648, cap: "Feature Engineering — 35개 신규 변수, 5-Fold OOF" },
    { src: "/media/slides/jeonse-04.jpg", w: 1152, h: 648, cap: "인사이트 8가지" },
  ] },
  "evolve-search": { hero: { src: "/media/combi-demo-poster.jpg", w: 1440, h: 938 }, figs: [
    { src: "/media/print-combi-20.jpg", w: 1440, h: 938, cap: "세대별 LLM 시도 — 무효 / 새 함수 / 점수" },
  ] },
};

const SKILLS = ["LLM Pipeline 설계", "Prompt Engineering", "RAG System 설계", "Python", "FastAPI", "TypeScript / Next.js", "PostgreSQL", "Docker · Vercel · Railway"];

export default function PrintPage() {
  const list = ORDER.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);
  let page = 1;
  const Foot = ({ label }: { label: string }) => (
    <div className="foot"><span>이호성 — AI Product Builder · {label}</span><span>{page++}</span></div>
  );

  return (
    <>
      {/* Cover */}
      <section className="pp cover">
        <div className="row">
          <div style={{ flex: 1 }}>
            <div className="name">이호성</div>
            <div className="role">AI Product Builder</div>
            <div className="edu"><b>홍익대학교</b> 서울캠퍼스 자율전공학부 (컴퓨터공학과) · 3학년<br />2002년생 · 서울</div>
            <div className="contact">{site.email}<br />hoseong.surinet.net · github.com/yummyDay22</div>
          </div>
          <div className="photo"><img src="/media/id-photo.png" alt="" /></div>
        </div>
        <p className="intro">
          문제를 정의하고, 기획하고, 직접 만들어 검증합니다. AI 수리논술 첨삭 서비스 &lsquo;수리넷&rsquo;을 1인 창업해 베타를 운영 중이고, OpenAI × 조코딩 파트너스 AX 인재전쟁(삼일PwC)에서 지원자 5,300명 중 본선 60명에 들었으며, 도메인 지식이 없던 데이터 사이언스 해커톤에서 우승했습니다. 사규 RAG 챗봇을 3주 만에 단독 배포했고, 토스증권 Open API 기반 AI 거래 앱을 17일 동안 혼자 만들었습니다. AI가 만든 결과물이라도 노트 없이 30초 안에 설명하지 못하면 제 것이 아니라고 생각합니다.
        </p>
        <div className="skills">{SKILLS.map((s) => <span key={s}>{s}</span>)}</div>
        <div className="toc">
          <div className="h">Projects</div>
          {list.map((p, i) => (
            <div key={p.slug} className="r"><b>{i + 1}. {SHORT[p.slug]}</b><span>{p.timeline}</span></div>
          ))}
        </div>
        <Foot label="Portfolio 2026" />
      </section>

      {list.map((p, i) => {
        const v = VIS[p.slug] ?? {};
        const tall = v.hero && v.hero.h > v.hero.w;
        return (
          <PrintProject key={p.slug} p={p} i={i} v={v} tall={!!tall} Foot={Foot} />
        );
      })}
    </>
  );
}

function PrintProject({ p, i, v, tall, Foot }: { p: (typeof projects)[number]; i: number; v: (typeof VIS)[string]; tall: boolean; Foot: (x: { label: string }) => React.JSX.Element }) {
  const label = SHORT[p.slug];
  const [s1, s2, ...rest] = p.sections;
  return (
    <>
      {/* Page A: title, hero, stats, intro, story */}
      <section className="pp proj">
        <div className="kicker">Project {i + 1} · {p.tags.join(" · ")}</div>
        <h1>{p.title}</h1>
        <div className="tag">{p.tagline}</div>
        <div className="meta"><span>역할 <b>{p.role}</b></span><span>기간 <b>{p.timeline}</b></span>{p.links?.map((l) => <span key={l.href}>링크 <b>{l.href.replace(/^https?:\/\//, "")}</b></span>)}</div>

        {v.phones ? (
          <div className="hero" style={{ background: "#f6f6f8", padding: "8pt 0" }}>
            <div className="phones">{v.phones.map((src) => <img key={src} src={src} alt="" />)}</div>
          </div>
        ) : v.hero ? (
          <div className="hero" style={{ height: tall ? "58mm" : "64mm" }}>
            <img src={v.hero.src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: tall ? "center 35%" : "center top" }} />
          </div>
        ) : null}

        <div className="stats">{p.stats.map((s) => <div key={s.k} className="stat"><div className="v">{s.v}</div><div className="k">{s.k}</div></div>)}</div>
        <p className="intro">{p.intro}</p>
        <h2>Long story short</h2>
        <div className="story">{p.story.slice(0, 3).map((t) => <p key={t.slice(0, 20)}>{t}</p>)}</div>
        <Foot label={label} />
      </section>

      {/* Page B: sections + figures + tools */}
      <section className="pp proj">
        <div className="kicker">Project {i + 1} · {label}</div>
        {p.story.length > 3 && (
          <div className="story" style={{ marginTop: 8 }}>{p.story.slice(3).map((t) => <p key={t.slice(0, 20)}>{t}</p>)}</div>
        )}
        <div className="two" style={{ marginTop: 6 }}>
          <div>
            {[s1, s2, ...rest].filter(Boolean).map((s) => (
              <div key={s.title} className="sec">
                <h3>{s.title}</h3>
                <div className="b">{s.blurb}</div>
                {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              </div>
            ))}
          </div>
          <div>
            {v.figs && (
              <div className="figs">
                {v.figs.map((f) => (
                  <div key={f.src}>
                    <div className="fig" style={f.h > f.w ? { height: "70mm" } : undefined}>
                      <img src={f.src} alt="" style={f.h > f.w ? { width: "100%", height: "70mm", objectFit: "cover", objectPosition: "center 30%" } : { width: "100%", height: "auto" }} />
                    </div>
                    <div className="cap">{f.cap}</div>
                  </div>
                ))}
              </div>
            )}
            {v.phones && !v.figs && (
              <div className="figs">
                <div>
                  <div className="fig" style={{ background: "#f6f6f8", padding: "8pt 0" }}>
                    <div className="phones">{v.phones.slice(0, 2).map((src) => <img key={src} src={src} alt="" style={{ height: "70mm" }} />)}</div>
                  </div>
                  <div className="cap">앱 화면</div>
                </div>
              </div>
            )}
            <div className="sec"><h3>한 일</h3><div className="chips">{p.services.map((s) => <span key={s}>{s}</span>)}</div></div>
            <div className="sec"><h3>도구</h3><div className="chips">{p.tools.map((s) => <span key={s}>{s}</span>)}</div></div>
          </div>
        </div>
        <Foot label={label} />
      </section>
    </>
  );
}
