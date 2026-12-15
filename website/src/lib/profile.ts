import fs from "node:fs";
import path from "node:path";
import { load } from "js-yaml";

// The site's content comes from ../data/profile.yaml, the same file the resume and CV use.
// It is read at build time only, so nothing here ships to the browser.

export type Featured = { slug: string; title: string; blurb: string; tags: string[] };
export type Job = {
  company: string;
  url?: string;
  location: string;
  title: string;
  start: string;
  end: string;
  highlights: string[];
};
export type Degree = { school: string; degree: string; start: string; end?: string; gpa?: string };
export type Publication = { authors: string; title: string; venue?: string; year: number };
export type SkillGroup = { group: string; items: string[] };
export type Project = { name: string; url: string; year?: string; description: string };

export type Profile = {
  name: string;
  headline: string;
  tagline: string;
  location: string;
  email: string;
  links: { website: string; github: string; linkedin: string; scholar: string };
  summary: string;
  featured: Featured[];
  experience: Job[];
  education: Degree[];
  publications: Publication[];
  skills: SkillGroup[];
  projects: Project[];
};

let cached: Profile | undefined;

export function getProfile(): Profile {
  if (!cached) {
    const file = path.join(process.cwd(), "..", "data", "profile.yaml");
    cached = load(fs.readFileSync(file, "utf8")) as Profile;
  }
  return cached;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2023-02" -> "Feb 2023"; "present" -> "Present"
export function formatMonth(value: string | undefined): string {
  if (!value) return "";
  if (value === "present") return "Present";
  const [year, month] = String(value).split("-");
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}
