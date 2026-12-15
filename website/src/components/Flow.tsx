import type { FlowStep } from "@/lib/work";

// A simple architecture diagram: steps left to right (top to bottom on phones),
// joined by arrows. Drawn with HTML and CSS so it follows the active look.
export default function Flow({ title, steps }: { title?: string; steps: FlowStep[] }) {
  return (
    <figure className="my-10 rounded-theme border border-border bg-surface p-5">
      {title && (
        <figcaption className="mb-4 font-mono text-xs tracking-wide text-accent uppercase">{title}</figcaption>
      )}
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-stretch md:gap-0">
        {steps.map((s, i) => (
          <li key={s.label} className="flex flex-col items-center md:flex-1 md:flex-row">
            <div className="w-full flex-1 rounded-theme border border-border bg-bg px-3 py-3 text-center">
              <p className="font-mono text-xs font-semibold text-text">{s.label}</p>
              {s.note && <p className="mt-1 text-[11px] leading-snug text-muted">{s.note}</p>}
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden className="px-1.5 py-1 font-mono text-accent">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
