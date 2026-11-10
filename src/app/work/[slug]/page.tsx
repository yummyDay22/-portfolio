import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, site } from "@/content/site";
import { MediaBlock } from "@/components/Media";
import SectionTiles from "@/components/SectionTiles";
import Link from "next/link";
import Footer from "@/components/Footer";
import { ArrowUpRight } from "@/components/Icons";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title} — ${site.name}` : site.fullName, description: p?.tagline };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <main className="page">
      <div className="grid">
        {/* Hero — title + intro (danielsun project page) */}
        <section className="tile xl span-2 rows-2" style={{ display: "flex", flexDirection: "column" }}>
          <div className="chips">{p.tags.map((t) => <span key={t} className="chip" style={{ background: "var(--win)", boxShadow: "var(--sh-card)" }}>{t}</span>)}</div>
          <h1 className="tile-title" style={{ fontSize: 36, lineHeight: "42px", marginTop: 24 }}>{p.title}</h1>
          <p className="tile-sub" style={{ fontSize: 18, lineHeight: "26px" }}>{p.tagline}</p>
          <p className="tile-p" style={{ marginTop: 20, fontSize: 15, lineHeight: "23px" }}>{p.intro}</p>
          {p.links && (
            <div className="link-row">
              {p.links.map((l) => <a key={l.href} className="btn btn-outline" href={l.href} target="_blank" rel="noreferrer">{l.label} <ArrowUpRight className="arrow" /></a>)}
            </div>
          )}
          <div className="list" style={{ marginTop: "auto", paddingTop: 24 }}>
            <div className="list-row"><span className="d">역할</span><span className="k" style={{ fontSize: 14, lineHeight: "20px", textAlign: "right" }}>{p.role}</span></div>
            <div className="list-row"><span className="d">기간</span><span className="k" style={{ fontSize: 14, lineHeight: "20px", textAlign: "right" }}>{p.timeline}</span></div>
          </div>
        </section>
        <section className="tile xl span-2 rows-2"><MediaBlock media={p.hero} big /></section>

        {/* Stats row — one tile, four columns */}
        <section className="tile span-4 auto stats">
          {p.stats.map((s) => (
            <div key={s.k} className="stat">
              <div className="v">{s.v}</div>
              <div className="k">{s.k}</div>
            </div>
          ))}
        </section>

        {/* Long story short */}
        <section className="tile xl span-2 auto">
          <h2 className="tile-h">Long story short</h2>
          <div style={{ marginTop: 16 }}>{p.story.map((t) => <p key={t.slice(0, 24)} className="tile-p" style={{ fontSize: 15, lineHeight: "24px" }}>{t}</p>)}</div>
        </section>
        <section className="tile auto">
          <p className="tile-p" style={{ color: "var(--faint)", marginBottom: 12 }}>한 일</p>
          <div className="chips">{p.services.map((s) => <span key={s} className="chip">{s}</span>)}</div>
        </section>
        <section className="tile auto">
          <p className="tile-p" style={{ color: "var(--faint)", marginBottom: 12 }}>도구</p>
          <div className="chips">{p.tools.map((s) => <span key={s} className="chip" style={{ background: "var(--win)", boxShadow: "var(--sh-card)" }}>{s}</span>)}</div>
        </section>

        {/* 여러 장으로 나눠 읽는 프로젝트 — 장 목록 */}
        {p.chapters && (
          <section className="tile xl span-4 auto">
            <h2 className="tile-h">{p.chapters.length}개의 장으로 읽기</h2>
            <p className="tile-p" style={{ marginTop: 6 }}>장마다 한 페이지씩, 처음부터 순서대로 읽거나 궁금한 장만 골라 읽을 수 있습니다.</p>
            <div className="chapter-grid">
              {p.chapters.map((c) => (
                <Link key={c.slug} href={`/work/${p.slug}/${c.slug}`} className="chapter-card">
                  <span className="chapter-no">{c.no}</span>
                  <h3 className="tile-title" style={{ fontSize: 22, lineHeight: "28px", marginTop: 14 }}>{c.title}</h3>
                  <p className="tile-p" style={{ marginTop: 8, fontSize: 14, lineHeight: "21px" }}>{c.summary}</p>
                  <span className="circle-btn chapter-go" aria-hidden><ArrowUpRight /></span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Sections — text tile + media tile pairs */}
        {p.sections.map((s) => (
          <SectionTiles key={s.title} s={s} />
        ))}

        <Footer />
      </div>
    </main>
  );
}
