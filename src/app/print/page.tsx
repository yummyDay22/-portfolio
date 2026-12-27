import type { Metadata } from "next";
import awards from "@/content/awards.json";
import { projects, site, type Project } from "@/content/site";
import { listContests, toProject } from "@/lib/contests";
import { PipelineDiagram, SignupsChart } from "@/components/StoryDiagrams";
import "./print.css";

export const metadata: Metadata = { title: "이호성 포트폴리오 — AI Product Builder", robots: { index: false, follow: false } };

const ORDER = ["surinet", "ax-talent-war", "hhi-hr-rag", "stockchat", "jeonse-hackathon", "evolve-search"];
const SHORT: Record<string, string> = {
  surinet: "수리넷", "ax-talent-war": "AX 인재전쟁", "hhi-hr-rag": "HD현대중공업 HR RAG 챗봇", stockchat: "스톡챗", "jeonse-hackathon": "서울 전세 보증금 예측", "evolve-search": "LLM 유도 진화 탐색 엔진",
};

type Fig = { src: string; w: number; h: number; cap: string };
type Vis = { hero?: { src: string; w: number; h: number }; phones?: string[]; figs?: Fig[] };

/* Print-only visuals per project: [hero image, extra figures] */
const VIS: Record<string, Vis> = {
  surinet: { hero: { src: "/media/surinet/web-landing.jpg", w: 1600, h: 1000 } },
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

/* 스크롤 스토리로 쓴 프로젝트(수리넷)는 장마다 그림을 골라 두 장씩 싣는다 */
const CHAPTER_PAGES: { ids: string[]; diagram?: "pipeline" | "signups"; figs: string[] }[] = [
  { ids: ["ai"], diagram: "pipeline", figs: [] },
  { ids: ["marketing"], diagram: "signups", figs: ["/media/surinet/insta-02.jpg", "/media/surinet/insta-05.jpg", "/media/surinet/mk-app-open.jpg"] },
  { ids: ["sales", "app"], figs: ["/media/surinet/app-2-home.jpg", "/media/surinet/app-4-result.jpg", "/media/surinet/app-5-feedback.jpg"] },
];

/* 이력서처럼 PDF에도 상을 받은 대회만 싣는다. 받지 못한 대회는 사이트에만 있다 */
function printList(): { p: Project; v: Vis; short: string }[] {
  const main = ORDER.map((s) => projects.find((p) => p.slug === s)).filter((p): p is Project => !!p);
  const won = listContests().filter((c) => c.award).map(toProject);
  const [first, ...rest] = main.map((p) => ({ p, short: SHORT[p.slug], v: VIS[p.slug] ?? {} }));
  return [
    first,
    ...won.map((p) => ({
      p,
      short: p.title,
      v: {
        hero: p.hero.type === "image" ? p.hero.img : undefined,
        figs: p.sections.flatMap((s) => (s.media?.type === "image" ? [{ ...s.media.img, cap: s.media.img.alt }] : [])).slice(0, 3),
      },
    })),
    ...rest,
  ];
}

function Foot({ label, page }: { label: string; page: number }) {
  return <div className="foot"><span>이호성 — AI Product Builder · {label}</span><span>{page}</span></div>;
}

export default function PrintPage() {
  const list = printList();
  let next = 2;
  const pages = list.map(({ p }) => {
    const first = next;
    next += p.storyChapters ? 1 + CHAPTER_PAGES.length : 2;
    return first;
  });

  return (
    <>
      {/* Cover */}
      <section className="pp cover">
        <div className="row">
          <div style={{ flex: 1 }}>
            <div className="name">이호성</div>
            <div className="role">AI Product Builder</div>
            <div className="edu"><b>홍익대학교</b> 서울캠퍼스 자율전공학부 · 3학년<br />2002년생 · 서울</div>
            <div className="contact">{site.email}<br />hoseong.surinet.net · github.com/yummyDay22</div>
          </div>
          <div className="photo"><img src="/media/id-photo.png" alt="" /></div>
        </div>
        <p className="intro">
          문제를 정의하고, 기획하고, 직접 만들어 검증합니다. AI 수리논술 첨삭 서비스 &lsquo;수리넷&rsquo;을 1인 창업해 <span style={{ whiteSpace: "nowrap" }}>웹·iOS·Android로</span> 운영하고 있고, OpenAI × 조코딩 파트너스 AX 인재전쟁(삼일PwC)에서 지원자 5,300명 중 본선 60명에 들었으며, 도메인 지식이 없던 데이터 사이언스 해커톤에서 우승했습니다. HD현대중공업 사규 기반 HR RAG 챗봇 데모를 단독으로 구축·배포했고, 토스증권 Open API 기반 AI 거래 앱을 혼자 설계·개발했습니다.
        </p>
        <div className="skills">{SKILLS.map((s) => <span key={s}>{s}</span>)}</div>
        <div className="toc">
          <div className="h">Awards</div>
          {awards.map((a) => (
            <div key={`${a.date}-${a.title}`} className="r"><b>{a.title} {a.prize}</b><span>{a.org ? `${a.org} · ` : ""}{a.date}</span></div>
          ))}
        </div>
        <div className="toc">
          <div className="h">Projects</div>
          {list.map(({ p, short }, i) => (
            <div key={p.slug} className="r"><b>{i + 1}. {short}</b><span>{p.timeline}</span></div>
          ))}
        </div>
        <Foot label="Portfolio" page={1} />
      </section>

      {list.map(({ p, v, short }, i) =>
        p.storyChapters
          ? <PrintStory key={p.slug} p={p} i={i} v={v} label={short} page={pages[i]} />
          : <PrintProject key={p.slug} p={p} i={i} v={v} label={short} page={pages[i]} />
      )}
    </>
  );
}

type PartProps = { p: Project; i: number; v: Vis; label: string; page: number };

function Head({ p, i, v }: { p: Project; i: number; v: Vis }) {
  const tall = !!v.hero && v.hero.h > v.hero.w;
  return (
    <>
      <div className="kicker">Project {i + 1} · {p.tags.join(" · ")}</div>
      <h1>{p.title}</h1>
      <div className="tag">{p.tagline}</div>
      <div className="meta"><span>역할 <b>{p.role}</b></span><span>기간 <b>{p.timeline}</b></span>{p.links?.slice(0, 1).map((l) => <span key={l.href}>링크 <b>{l.href.replace(/^https?:\/\//, "")}</b></span>)}</div>

      {v.phones ? (
        <div className="hero" style={{ background: "#f6f6f8", padding: "8pt 0" }}>
          <div className="phones">{v.phones.map((src) => <img key={src} src={src} alt="" />)}</div>
        </div>
      ) : v.hero ? (
        <div className="hero" style={{ height: tall ? "58mm" : "64mm" }}>
          <img src={v.hero.src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: tall ? "center 35%" : "center top" }} />
        </div>
      ) : null}

      <div className="stats" style={{ gridTemplateColumns: `repeat(${p.stats.length}, 1fr)` }}>{p.stats.map((s) => <div key={s.k} className="stat"><div className="v">{s.v}</div><div className="k">{s.k}</div></div>)}</div>
      <p className="intro">{p.intro}</p>
    </>
  );
}

function Chips({ p }: { p: Project }) {
  return (
    <>
      <div className="sec"><h3>한 일</h3><div className="chips">{p.services.map((s) => <span key={s}>{s}</span>)}</div></div>
      <div className="sec"><h3>도구</h3><div className="chips">{p.tools.map((s) => <span key={s}>{s}</span>)}</div></div>
    </>
  );
}

function PrintStory({ p, i, v, label, page }: PartProps) {
  const chapters = p.storyChapters ?? [];
  return (
    <>
      <section className="pp proj">
        <Head p={p} i={i} v={v} />
        <h2>다섯 갈래로 한 일</h2>
        <div className="chap-list">
          {chapters.map((c) => (
            <div key={c.id}><b>{c.label}</b><p>{c.lead}</p></div>
          ))}
        </div>
        <Chips p={p} />
        <Foot label={label} page={page} />
      </section>

      {CHAPTER_PAGES.map((cp, n) => (
        <section key={cp.ids.join()} className="pp proj">
          <div className="kicker">Project {i + 1} · {label}</div>
          {chapters.filter((c) => cp.ids.includes(c.id)).map((c) => (
            <div key={c.id} className="chap">
              <h2>{c.title}</h2>
              <div className="steps">
                {c.steps.map((s) => (
                  <div key={s.title} className="sec">
                    <h3>{s.title}</h3>
                    {s.body && <div className="b">{s.body}</div>}
                    {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                  </div>
                ))}
              </div>
            </div>
          ))}
          {cp.diagram && <div className={`diagram ${cp.diagram}`}>{cp.diagram === "pipeline" ? <PipelineDiagram /> : <SignupsChart />}</div>}
          {cp.figs.length > 0 && <div className="shots">{cp.figs.map((src) => <img key={src} src={src} alt="" />)}</div>}
          <Foot label={label} page={page + 1 + n} />
        </section>
      ))}
    </>
  );
}

function PrintProject({ p, i, v, label, page }: PartProps) {
  return (
    <>
      {/* Page A: title, hero, stats, intro, story */}
      <section className="pp proj">
        <Head p={p} i={i} v={v} />
        <h2>{p.storyTitle ?? "Long story short"}</h2>
        <div className="story">{p.story.slice(0, 3).map((t) => <p key={t.slice(0, 20)}>{t}</p>)}</div>
        <Foot label={label} page={page} />
      </section>

      {/* Page B: sections + figures + tools */}
      <section className="pp proj">
        <div className="kicker">Project {i + 1} · {label}</div>
        {p.story.length > 3 && (
          <div className="story" style={{ marginTop: 8 }}>{p.story.slice(3).map((t) => <p key={t.slice(0, 20)}>{t}</p>)}</div>
        )}
        <div className="two" style={{ marginTop: 6 }}>
          <div>
            {p.sections.map((s) => (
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
            <Chips p={p} />
          </div>
        </div>
        <Foot label={label} page={page + 1} />
      </section>
    </>
  );
}
