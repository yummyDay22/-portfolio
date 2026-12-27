import type { Section } from "@/content/site";
import { MediaBlock, Pic } from "@/components/Media";

/* 프로젝트·장 페이지 공용: 글 타일 + 미디어 타일 한 쌍 */
export default function SectionTiles({ s }: { s: Section }) {
  const text = (
    <section className={`tile xl ${s.wide ? "span-4" : "span-2"} auto`}>
      <h2 className="tile-title" style={{ fontSize: 22, lineHeight: "28px" }}>{s.title}</h2>
      <p className="tile-sub" style={{ fontSize: 15, lineHeight: "23px", marginTop: 8 }}>{s.blurb}</p>
      {s.body?.map((t) => <p key={t.slice(0, 20)} className="tile-p" style={{ marginTop: 12 }}>{t}</p>)}
      {s.bullets && <ul className="bullets">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
    </section>
  );
  if (!s.media) return text;
  if (s.wide && s.media.type === "image") {
    return (
      <section className="tile xl span-4 auto">
        <h2 className="tile-title" style={{ fontSize: 22, lineHeight: "28px" }}>{s.title}</h2>
        <p className="tile-sub" style={{ fontSize: 15, lineHeight: "23px", marginTop: 8 }}>{s.blurb}</p>
        {s.bullets && <ul className="bullets">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
        <div className="win" style={{ marginTop: 24, overflow: "hidden" }}><Pic img={s.media.img} sizes="(max-width: 640px) 100vw, 1400px" /></div>
      </section>
    );
  }
  if (s.media.type === "gallery") {
    return (
      <>
        <section className="tile span-4" style={{ minHeight: s.media.size === "lg" ? 600 : 420 }}>
          <h2 className="tile-title" style={{ fontSize: 22, lineHeight: "28px" }}>{s.title}</h2>
          <p className="tile-sub" style={{ fontSize: 15, lineHeight: "23px", marginTop: 8 }}>{s.blurb}</p>
          <MediaBlock media={s.media} />
        </section>
      </>
    );
  }
  return (
    <>
      <section className="tile xl span-2 rows-2">
        <h2 className="tile-title" style={{ fontSize: 22, lineHeight: "28px" }}>{s.title}</h2>
        <p className="tile-sub" style={{ fontSize: 15, lineHeight: "23px", marginTop: 8 }}>{s.blurb}</p>
        {s.body?.map((t) => <p key={t.slice(0, 20)} className="tile-p" style={{ marginTop: 12 }}>{t}</p>)}
        {s.bullets && <ul className="bullets">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
      </section>
      <section className="tile xl span-2 rows-2"><MediaBlock media={s.media} /></section>
    </>
  );
}
