import type { Profile } from "@/lib/profile";
import { formatMonth } from "@/lib/profile";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-b border-border">
      <div className="mx-auto max-w-5xl px-5 py-20">
        <h2 className="section-title mb-10 font-display text-2xl font-semibold tracking-tight">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-theme border border-border px-2 py-0.5 font-mono text-[11px] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function About({ profile }: { profile: Profile }) {
  return (
    <Section id="about" title="About">
      <p className="max-w-3xl text-lg leading-relaxed">{profile.summary}</p>
      <div className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {profile.skills.map((s) => (
          <div key={s.group}>
            <h3 className="mb-2 font-mono text-xs tracking-wide text-accent uppercase">{s.group}</h3>
            <p className="text-sm leading-relaxed text-muted">{s.items.join(" · ")}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Work({ profile }: { profile: Profile }) {
  return (
    <Section id="work" title="Featured work">
      <div className="grid gap-5 md:grid-cols-2">
        {profile.featured.map((f, i) => (
          <a
            key={f.slug}
            href={`/work/${f.slug}/`}
            className="group flex flex-col rounded-theme border border-border bg-surface p-6 transition-colors hover:border-accent"
          >
            <span className="mb-3 flex justify-between font-mono text-xs text-muted">
              {String(i + 1).padStart(2, "0")}
              <span className="opacity-0 transition-opacity group-hover:opacity-100">Read more →</span>
            </span>
            <h3 className="font-display text-lg font-semibold group-hover:text-accent">{f.title}</h3>
            <p className="mt-3 mb-5 flex-1 text-sm leading-relaxed text-muted">{f.blurb}</p>
            <Tags items={f.tags} />
          </a>
        ))}
      </div>
    </Section>
  );
}

export function Experience({ profile }: { profile: Profile }) {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-12">
        {profile.experience.map((job) => (
          <li key={`${job.company}-${job.title}`} className="grid gap-2 md:grid-cols-[11rem_1fr] md:gap-8">
            <p className="font-mono text-xs text-muted md:pt-1.5">
              {formatMonth(job.start)} – {formatMonth(job.end)}
            </p>
            <div>
              <h3 className="font-display text-lg font-semibold">{job.title}</h3>
              <p className="text-sm text-accent">
                {job.url ? (
                  <a href={job.url} {...external} className="hover:underline">
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
                <span className="text-muted"> · {job.location}</span>
              </p>
              <ul className="mt-4 space-y-2.5">
                {job.highlights.map((h) => (
                  <li key={h} className="relative pl-5 text-sm leading-relaxed text-muted">
                    <span aria-hidden className="absolute left-0 top-[0.55em] h-1.5 w-1.5 bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Research({ profile }: { profile: Profile }) {
  return (
    <Section id="research" title="Research & education">
      <div className="grid gap-12 md:grid-cols-[3fr_2fr]">
        <div>
          <h3 className="mb-5 font-mono text-xs tracking-wide text-accent uppercase">Publications</h3>
          <ol className="space-y-5">
            {profile.publications.map((p) => (
              <li key={p.title} className="text-sm leading-relaxed">
                <p className="font-medium">{p.title}</p>
                <p className="text-muted">
                  {p.authors.split(", ").map((a, i, all) => (
                    <span key={a}>
                      {a === "D. Sawyer" ? <strong className="text-text">{a}</strong> : a}
                      {i < all.length - 1 ? ", " : ""}
                    </span>
                  ))}
                  {" · "}
                  {p.venue ? `${p.venue}, ` : ""}
                  {p.year}
                </p>
              </li>
            ))}
          </ol>
          <a href={profile.links.scholar} {...external} className="mt-6 inline-block font-mono text-sm text-accent hover:underline">
            Google Scholar →
          </a>
        </div>
        <div>
          <h3 className="mb-5 font-mono text-xs tracking-wide text-accent uppercase">Education</h3>
          <ul className="space-y-5">
            {profile.education.map((d) => (
              <li key={d.degree} className="text-sm">
                <p className="font-medium">{d.degree}</p>
                <p className="text-muted">
                  {d.school} · {formatMonth(d.end)}
                  {d.gpa ? ` · GPA ${d.gpa}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Projects({ profile }: { profile: Profile }) {
  return (
    <Section id="projects" title="Open source">
      <ul className="divide-y divide-border border-y border-border">
        {profile.projects.map((p) => (
          <li key={p.name}>
            <a
              href={p.url}
              {...external}
              className="group grid gap-1 py-4 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-sm font-medium group-hover:text-accent">{p.name}</span>
              <span className="text-sm text-muted">{p.description}</span>
              <span className="font-mono text-xs text-muted">{p.year}</span>
            </a>
          </li>
        ))}
      </ul>
      <a href={profile.links.github} {...external} className="mt-6 inline-block font-mono text-sm text-accent hover:underline">
        More on GitHub →
      </a>
    </Section>
  );
}

export function Contact({ profile }: { profile: Profile }) {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "LinkedIn", value: "in/sawyermade0", href: profile.links.linkedin },
    { label: "GitHub", value: "sawyermade", href: profile.links.github },
    { label: "Scholar", value: "Google Scholar", href: profile.links.scholar },
  ];
  return (
    <Section id="contact" title="Contact">
      <p className="mb-8 max-w-2xl text-lg text-muted">
        Looking for ML engineering roles in computer vision, real-time video AI, and LLM systems. Email is the best way to reach me.
      </p>
      <dl className="grid gap-4 sm:grid-cols-2">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            {...(l.href.startsWith("http") ? external : {})}
            className="rounded-theme border border-border bg-surface px-5 py-4 transition-colors hover:border-accent"
          >
            <dt className="font-mono text-xs text-muted uppercase">{l.label}</dt>
            <dd className="mt-1 font-medium">{l.value}</dd>
          </a>
        ))}
      </dl>
    </Section>
  );
}
