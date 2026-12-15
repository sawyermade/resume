// Draws a detector-style bounding box (corner brackets, scan line, class label with a
// confidence score) around its children. Pure CSS; animations live in globals.css.
export default function DetectBox({
  label,
  score,
  children,
  className = "",
}: {
  label: string;
  score: string;
  children: React.ReactNode;
  className?: string;
}) {
  const corner = "absolute h-3 w-3 border-accent";
  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <span aria-hidden className="detect-box pointer-events-none absolute -inset-x-3 -inset-y-2 border border-accent/40">
        <span className={`${corner} -left-px -top-px border-l-2 border-t-2`} />
        <span className={`${corner} -right-px -top-px border-r-2 border-t-2`} />
        <span className={`${corner} -bottom-px -left-px border-b-2 border-l-2`} />
        <span className={`${corner} -bottom-px -right-px border-b-2 border-r-2`} />
        <span className="detect-scan absolute inset-x-0 h-px bg-accent shadow-[0_0_8px_var(--accent)]" />
        <span className="detect-label absolute -top-6 left-[-1px] whitespace-nowrap bg-accent px-1.5 py-0.5 font-mono text-[11px] leading-none font-medium text-on-accent">
          {label} <span className="opacity-75">{score}</span>
        </span>
      </span>
    </span>
  );
}
