"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project, StoryChapter, StoryMedia } from "@/content/site";
import { ArrowUpRight } from "./Icons";
import { PipelineDiagram, SignupsChart } from "./StoryDiagrams";

/*
 * 프로젝트 한 편을 위에서 아래로 쭉 읽는 스크롤 스토리.
 * 넓은 화면: 왼쪽 큰 그림이 붙어 있고(sticky), 오른쪽 설명이 화면 가운데를 지날 때마다 그림이 바뀐다.
 * 좁은 화면: 설명마다 그림을 바로 위에 붙여 세로로 읽는다.
 */
export default function ProjectStory({ p }: { p: Project }) {
  const chapters = p.storyChapters ?? [];
  const [current, setCurrent] = useState("intro");

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-story-chapter]"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.getAttribute("data-story-chapter") || "intro")),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const [name, subtitle] = p.title.split(" — ");
  const nav = [{ id: "intro", label: "소개" }, ...chapters.map((c) => ({ id: c.id, label: c.label }))];

  return (
    <div className="story">
      {/* 소개 */}
      <section className="story-hero" id="intro" data-story-chapter="intro">
        <div className="story-hero-text">
          <div className="chips">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <h1 className="story-hero-name">{name}</h1>
          {subtitle && <p className="story-hero-sub">{subtitle}</p>}
          <p className="story-hero-intro">{p.intro}</p>
          {p.links && (
            <div className="link-row">
              {p.links.map((l) => (
                <a key={l.href} className="btn btn-outline" href={l.href} target="_blank" rel="noreferrer">
                  {l.label} <ArrowUpRight className="arrow" />
                </a>
              ))}
            </div>
          )}
          <div className="list story-hero-meta">
            <div className="list-row"><span className="d">역할</span><span className="k">{p.role}</span></div>
            <div className="list-row"><span className="d">기간</span><span className="k">{p.timeline}</span></div>
          </div>
        </div>
        <div className="story-hero-visual" aria-hidden>
          {p.hero.type === "image" && (
            <div className="story-hero-win">
              <Image src={p.hero.img.src} alt="" width={p.hero.img.w} height={p.hero.img.h} sizes="(max-width: 900px) 100vw, 760px" quality={90} priority />
            </div>
          )}
          {p.storyHeroCard && (
            <div className="story-hero-card">
              <Image src={p.storyHeroCard.src} alt="" width={p.storyHeroCard.w} height={p.storyHeroCard.h} sizes="240px" quality={90} priority />
            </div>
          )}
        </div>
      </section>

      <section className="story-stats" style={{ ["--n" as string]: p.stats.length }}>
        {p.stats.map((s) => (
          <div key={s.k} className="stat">
            <div className="v">{s.v}</div>
            <div className="k">{s.k}</div>
          </div>
        ))}
      </section>

      {chapters.length > 0 && (
        <div className="story-toc">
          {chapters.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="story-toc-item">
              <span className="story-toc-no">{c.no}</span>
              <span className="story-toc-label">{c.label}</span>
              <span className="story-toc-title">{c.title}</span>
            </a>
          ))}
        </div>
      )}

      {chapters.map((c) => <Chapter key={c.id} c={c} />)}

      {/* 떠 있는 장 목록 */}
      <nav className="story-nav" aria-label="이야기 순서">
        {nav.map((n) => (
          <a key={n.id} href={`#${n.id}`} className={n.id === current ? "on" : undefined}>{n.label}</a>
        ))}
      </nav>
    </div>
  );
}

function Chapter({ c }: { c: StoryChapter }) {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const total = String(c.steps.length).padStart(2, "0");
  return (
    <section className="story-chapter" id={c.id} data-story-chapter={c.id}>
      <header className="story-head">
        <span className="story-head-no">{c.no}</span>
        <div>
          <p className="story-head-label">{c.label}</p>
          <h2 className="story-head-title">{c.title}</h2>
          <p className="story-head-lead">{c.lead}</p>
        </div>
      </header>

      <div className="story-scrolly">
        <div className="story-stage" aria-hidden>
          <div className="story-stage-inner">
            {c.steps.map((s, i) => (
              <div key={s.title} className={i === active ? "story-layer on" : i < active ? "story-layer past" : "story-layer"}>
                <MediaView m={s.media} />
              </div>
            ))}
            <div className="story-stage-dots">
              {c.steps.map((s, i) => <i key={s.title} className={i === active ? "on" : undefined} />)}
            </div>
          </div>
        </div>

        <div className="story-steps">
          {c.steps.map((s, i) => (
            <div key={s.title} ref={(el) => { steps.current[i] = el; }} data-i={i} className={i === active ? "story-step on" : "story-step"}>
              <div className="story-step-media"><MediaView m={s.media} /></div>
              <p className="story-step-count">{String(i + 1).padStart(2, "0")} / {total}</p>
              <h3 className="story-step-title">{s.title}</h3>
              {s.body && <p className="story-step-body">{s.body}</p>}
              {s.bullets && <ul className="story-step-bullets">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MediaView({ m }: { m: StoryMedia }) {
  if (m.kind === "pipeline") return <PipelineDiagram />;
  if (m.kind === "signups") return <SignupsChart />;
  if (m.kind === "cards") {
    return (
      <div className={`story-cards n${m.imgs.length}`}>
        {m.imgs.map((im) => (
          <div key={im.src} className="story-cards-item">
            <Image src={im.src} alt={im.alt} width={im.w} height={im.h} sizes="(max-width: 900px) 45vw, 360px" quality={90} />
          </div>
        ))}
      </div>
    );
  }
  if (m.kind === "phone") {
    return (
      <div className="phone story-phone">
        <div className="phone-screen" style={{ position: "relative" }}>
          <Image src={m.img.src} alt={m.img.alt} fill sizes="400px" quality={90} style={{ objectFit: "cover", objectPosition: "top" }} />
        </div>
      </div>
    );
  }
  return (
    <div className={m.kind === "screen" ? "story-media screen" : "story-media card"}>
      <Image src={m.img.src} alt={m.img.alt} width={m.img.w} height={m.img.h} sizes="(max-width: 900px) 100vw, 900px" quality={90} />
    </div>
  );
}
