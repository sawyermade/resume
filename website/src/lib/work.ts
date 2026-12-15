import fs from "node:fs";
import path from "node:path";
import { load } from "js-yaml";
import { marked } from "marked";

// Write-ups for the "Featured work" cards: one Markdown file per card in ../data/work/,
// named after the card's slug in profile.yaml, with YAML front matter.

export type FlowStep = { label: string; note?: string };
export type WorkLink = { label: string; url: string };

export type WorkMeta = {
  title: string;
  summary: string;
  period: string;
  role: string;
  stack: string[];
  flow?: FlowStep[];
  flowTitle?: string;
  links?: WorkLink[];
};

export type Work = WorkMeta & { slug: string; html: string };

const DIR = path.join(process.cwd(), "..", "data", "work");

export function getWorkSlugs(): string[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getWork(slug: string): Work {
  const raw = fs.readFileSync(path.join(DIR, `${slug}.md`), "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`data/work/${slug}.md needs YAML front matter between --- lines`);
  const meta = load(match[1]) as WorkMeta;
  const html = marked.parse(match[2], { async: false });
  return { ...meta, slug, html };
}
