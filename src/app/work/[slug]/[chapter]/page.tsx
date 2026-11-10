import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, site } from "@/content/site";
import { MediaBlock } from "@/components/Media";
import SectionTiles from "@/components/SectionTiles";
import Footer from "@/components/Footer";
import { ArrowUpRight } from "@/components/Icons";

/* 프로젝트를 여러 장으로 나눠 한 장씩 읽는 페이지 (예: /work/surinet/grading-ai) */
export function generateStaticParams() {
  return projects.flatMap((p) => (p.chapters ?? []).map((c) => ({ slug: p.slug, chapter: c.slug })));
}

function find(slug: string, chapter: string) {
  const p = projects.find((x) => x.slug === slug);
  const i = p?.chapters?.findIndex((c) => c.slug === chapter) ?? -1;
  return p && p.chapters && i >= 0 ? { p, chapters: p.chapters, i, c: p.chapters[i] } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; chapter: string }> }): Promise<Metadata> {
  const { slug, chapter } = await params;
  const hit = find(slug, chapter);
  return hit
    ? { title: `${hit.c.title} — ${hit.p.title.split(" — ")[0]} — ${site.name}`, description: hit.c.summary }
    : { title: site.fullName };
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string; chapter: string }> }) {
  const { slug, chapter } = await params;
  const hit = find(slug, chapter);
  if (!hit) notFound();
  const { p, chapters, i, c } = hit;
  const prev = i > 0 ? chapters[i - 1] : null;
  const next = i < chapters.length - 1 ? chapters[i + 1] : null;
  const projectName = p.title.split(" — ")[0];

  return (
    <main className="page">
      <div className="grid">
        <section className="tile xl span-2 rows-2" style={{ display: "flex", flexDirection: "column" }}>
          <div className="chips">
            <Link href={`/work/${p.slug}`} className="chip" style={{ background: "var(--win)", boxShadow: "var(--sh-card)", textDecoration: "none" }}>← {projectName}</Link>
            <span className="chip">{c.no} / {String(chapters.length).padStart(2, "0")}</span>
          </div>
          <p className="tile-p" style={{ marginTop: 24, color: "var(--faint)" }}>{c.no} · {c.title}</p>
          <h1 className="tile-title" style={{ fontSize: 36, lineHeight: "44px", marginTop: 8 }}>{c.headline}</h1>
          <p className="tile-sub" style={{ fontSize: 18, lineHeight: "26px" }}>{c.summary}</p>
          <div style={{ marginTop: 20 }}>
            {c.body.map((t) => <p key={t.slice(0, 24)} className="tile-p" style={{ fontSize: 15, lineHeight: "24px" }}>{t}</p>)}
          </div>
          <div className="list" style={{ marginTop: "auto", paddingTop: 24 }}>
            {chapters.map((x) => (
              <Link key={x.slug} href={`/work/${p.slug}/${x.slug}`} className="list-row" style={{ textDecoration: "none" }}>
                <span className="d">{x.no}</span>
                <span className="k" style={{ fontSize: 14, lineHeight: "20px", textAlign: "right", color: x.slug === c.slug ? "var(--ink)" : "var(--muted)" }}>{x.title}</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="tile xl span-2 rows-2"><MediaBlock media={c.cover} big /></section>

        {c.stats && (
          <section className="tile span-4 auto stats">
            {c.stats.map((s) => (
              <div key={s.k} className="stat">
                <div className="v">{s.v}</div>
                <div className="k">{s.k}</div>
              </div>
            ))}
          </section>
        )}

        {c.sections.map((s) => (
          <SectionTiles key={s.title} s={s} />
        ))}

        {/* 이전·다음 장 */}
        {prev ? (
          <Link href={`/work/${p.slug}/${prev.slug}`} className="tile xl span-2 auto tile-link chapter-nav">
            <span className="tile-p" style={{ color: "var(--faint)" }}>← 이전 장 · {prev.no}</span>
            <span className="tile-title" style={{ fontSize: 24, lineHeight: "30px", marginTop: 12 }}>{prev.title}</span>
          </Link>
        ) : (
          <Link href={`/work/${p.slug}`} className="tile xl span-2 auto tile-link chapter-nav">
            <span className="tile-p" style={{ color: "var(--faint)" }}>← 처음으로</span>
            <span className="tile-title" style={{ fontSize: 24, lineHeight: "30px", marginTop: 12 }}>{projectName} 개요</span>
          </Link>
        )}
        {next ? (
          <Link href={`/work/${p.slug}/${next.slug}`} className="tile xl span-2 auto tile-link chapter-nav">
            <span className="tile-p" style={{ color: "var(--faint)" }}>다음 장 · {next.no} →</span>
            <span className="tile-title" style={{ fontSize: 24, lineHeight: "30px", marginTop: 12 }}>{next.title}</span>
            <div className="tile-foot"><span /><span className="circle-btn" aria-hidden><ArrowUpRight /></span></div>
          </Link>
        ) : (
          <Link href={`/work/${p.slug}`} className="tile xl span-2 auto tile-link chapter-nav">
            <span className="tile-p" style={{ color: "var(--faint)" }}>마지막 장입니다</span>
            <span className="tile-title" style={{ fontSize: 24, lineHeight: "30px", marginTop: 12 }}>{projectName} 개요로 돌아가기</span>
          </Link>
        )}

        <Footer />
      </div>
    </main>
  );
}
