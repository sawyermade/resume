import type { Metadata } from "next";
import Header from "@/components/Header";
import Flow from "@/components/Flow";
import { getProfile } from "@/lib/profile";
import { getWork, getWorkSlugs } from "@/lib/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  const { name } = getProfile();
  return {
    title: `${work.title} | ${name}`,
    description: work.summary,
    openGraph: { title: work.title, description: work.summary, images: ["/avatar.jpg"] },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = getWork(slug);
  const profile = getProfile();
  const order = profile.featured.map((f) => f.slug);
  const next = order[(order.indexOf(slug) + 1) % order.length];
  const nextTitle = profile.featured.find((f) => f.slug === next)?.title;

  return (
    <>
      <Header name={profile.name} home="/" />
      <main className="mx-auto max-w-3xl px-5 py-16">
        <a href="/#work" className="font-mono text-sm text-muted hover:text-accent">
          ← All work
        </a>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight sm:text-4xl">{work.title}</h1>
        <p className="mt-4 text-lg text-muted">{work.summary}</p>

        <dl className="mt-8 grid gap-4 border-y border-border py-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="font-mono text-xs text-muted uppercase">When</dt>
            <dd className="mt-1">{work.period}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-mono text-xs text-muted uppercase">Role</dt>
            <dd className="mt-1">{work.role}</dd>
          </div>
          <div className="sm:col-span-3">
            <dt className="font-mono text-xs text-muted uppercase">Stack</dt>
            <dd className="mt-2 flex flex-wrap gap-1.5">
              {work.stack.map((s) => (
                <span key={s} className="rounded-theme border border-border px-2 py-0.5 font-mono text-[11px] text-muted">
                  {s}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        {work.flow && <Flow title={work.flowTitle} steps={work.flow} />}

        <article className="prose" dangerouslySetInnerHTML={{ __html: work.html }} />

        {work.links && work.links.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-3">
            {work.links.map((l) => (
              <li key={l.url}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-theme border border-border px-4 py-2 font-mono text-sm hover:border-accent hover:text-accent"
                >
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        )}

        <a
          href={`/work/${next}/`}
          className="mt-16 block rounded-theme border border-border bg-surface p-5 transition-colors hover:border-accent"
        >
          <span className="font-mono text-xs text-muted uppercase">Next</span>
          <span className="mt-1 block font-display font-semibold">{nextTitle} →</span>
        </a>
      </main>
    </>
  );
}
