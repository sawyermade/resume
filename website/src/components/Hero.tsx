import type { Profile } from "@/lib/profile";
import DetectBox from "./DetectBox";

export default function Hero({ profile }: { profile: Profile }) {
  const buttons = [
    { href: "/pdf/resume.pdf", label: "Resume", primary: true },
    { href: "/pdf/cv.pdf", label: "CV" },
    { href: profile.links.github, label: "GitHub" },
    { href: profile.links.scholar, label: "Scholar" },
    { href: profile.links.linkedin, label: "LinkedIn" },
  ];

  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div aria-hidden className="hero-grid absolute inset-0" />
      <div className="relative mx-auto grid max-w-5xl items-center gap-12 px-5 py-20 md:grid-cols-[1fr_auto] md:py-28">
        <div>
          <p className="mb-14 font-mono text-xs tracking-wide text-muted uppercase">
            {profile.location} · Open to ML engineering roles
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
            <DetectBox label="ml_engineer" score="0.98">
              {profile.name}
            </DetectBox>
          </h1>
          <p className="mt-8 text-xl font-medium sm:text-2xl">{profile.headline}</p>
          <p className="mt-2 text-lg text-muted">{profile.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {buttons.map((b) => (
              <a
                key={b.label}
                href={b.href}
                {...(b.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`rounded-theme px-4 py-2 font-mono text-sm transition-colors ${
                  b.primary
                    ? "bg-accent text-on-accent hover:opacity-90"
                    : "border border-border text-text hover:border-accent hover:text-accent"
                }`}
              >
                {b.label}
              </a>
            ))}
          </div>
        </div>
        <div className="hidden justify-self-center md:block">
          <DetectBox label="sun_bro" score="0.99">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/avatar.jpg"
              alt="Solaire of Astora, praising the sun"
              width={220}
              height={220}
              className="h-52 w-52 rounded-theme object-cover"
            />
          </DetectBox>
        </div>
      </div>
    </section>
  );
}
