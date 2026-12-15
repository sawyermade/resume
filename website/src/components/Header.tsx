import ThemeSwitcher from "./ThemeSwitcher";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#research", label: "Research" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

// `home` is "/" on pages other than the home page, so the section links lead back to it.
export default function Header({ name, home = "" }: { name: string; home?: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
        <a href={`${home}#top`} className="flex items-center gap-2.5 font-display text-sm font-semibold">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/avatar.jpg" alt="" width={32} height={32} className="h-8 w-8 rounded-full border border-border object-cover" />
          <span>{name}</span>
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-5 text-sm text-muted md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={`${home}${n.href}`} className="transition-colors hover:text-text">
              {n.label}
            </a>
          ))}
        </nav>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
