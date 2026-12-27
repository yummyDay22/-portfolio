import fs from "node:fs";
import path from "node:path";
import { projects, type Img, type Project } from "@/content/site";

/*
 * 대회 프로젝트: src/content/contests/<대회 id>.json 파일 하나가 카드 하나, 페이지 하나가 된다.
 * 파일은 손으로 쓰지 않는다. 대회 기록에서 자동으로 만들어진다.
 */
export type Contest = {
  id: string;
  contest: string;
  host: string;
  title: string;
  tagline: string;
  role: string;
  when: string;
  submitted: string;
  why: string;
  how: { title: string; text: string; bullets?: string[]; image?: Img }[];
  result: string;
  numbers: { v: string; k: string }[];
  did: string[];
  tools: string[];
  links: { label: string; href: string }[];
  cover: Img;
  award: { prize: string; date: string } | null;
};

const ROOT = path.join(process.cwd(), "src", "content", "contests");

export function listContests(): Contest[] {
  if (!fs.existsSync(ROOT)) return [];
  return fs
    .readdirSync(ROOT)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8")) as Contest)
    .sort((a, b) => (a.submitted < b.submitted ? 1 : -1));
}

export function toProject(c: Contest): Project {
  /* 그림 있는 칸을 먼저 놓고, 글만 있는 칸이 홀수면 마지막 것을 한 줄 전체로 */
  const how = [...c.how.filter((h) => h.image), ...c.how.filter((h) => !h.image)];
  const loneText = how.filter((h) => !h.image).length % 2 === 1;
  return {
    slug: c.id,
    title: c.title,
    tagline: c.tagline,
    tags: [c.contest, ...(c.award ? [c.award.prize] : [])],
    card: "contest",
    role: c.role,
    timeline: `${c.when} · ${c.host}`,
    intro: c.why,
    stats: c.numbers,
    story: [c.result],
    storyTitle: "결과",
    services: c.did,
    tools: c.tools,
    links: c.links.length ? c.links : undefined,
    hero: { type: "image", frame: "win", img: c.cover },
    sections: how.map((h, i) => ({
      title: h.title,
      wide: loneText && i === how.length - 1,
      blurb: h.text,
      bullets: h.bullets,
      media: h.image ? { type: "image", frame: "win", img: h.image } : undefined,
    })),
  };
}

/* 홈과 /work 에 나오는 전부: 대표 프로젝트 다음에 최근 대회 순 */
export function allProjects(): Project[] {
  return [...projects, ...listContests().map(toProject)];
}
